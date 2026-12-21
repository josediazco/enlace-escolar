import { cacheLife } from "next/cache";
import {
  isWorkshopCategory,
  type WorkshopCategory,
} from "@/data/workshops-catalog";
import { getSupabasePublicServerClient } from "@/lib/supabase/admin";

export type CatalogWorkshop = {
  id: string;
  category: WorkshopCategory;
  title: string;
  description: string;
  modality: string;
  methodology: string;
  display_order: number;
};

export async function getCatalogWorkshops(
  category: WorkshopCategory,
): Promise<CatalogWorkshop[] | null> {
  "use cache";
  cacheLife("hours");

  const client = getSupabasePublicServerClient();
  if (!client) return null;

  const { data, error } = await client
    .from("workshops")
    .select(
      "id, category, title, description, modality, methodology, display_order, is_active",
    )
    .eq("is_active", true)
    .eq("category", category)
    .order("display_order", { ascending: true });

  if (error || !data) return null;

  return data.flatMap((row) => {
    if (
      typeof row.id !== "string" ||
      typeof row.title !== "string" ||
      typeof row.category !== "string" ||
      !isWorkshopCategory(row.category)
    ) {
      return [];
    }

    return [
      {
        id: row.id,
        category: row.category,
        title: row.title,
        description: typeof row.description === "string" ? row.description : "",
        modality:
          typeof row.modality === "string" && row.modality
            ? row.modality
            : "Presencial",
        methodology:
          typeof row.methodology === "string" ? row.methodology : "",
        display_order:
          typeof row.display_order === "number" ? row.display_order : 0,
      },
    ];
  });
}
