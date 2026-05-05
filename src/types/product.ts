export type DeliveryType = "pronta_entrega" | "pre_venda";

/** Visual do mock de camisa quando não há `image_url` (catálogo estático / vitrine). */
export type JerseyVisualVariant =
  | "yellow_circuit"
  | "blue_organic"
  | "fusion_split"
  | "fusion_front"
  | "fusion_yellow_core";

export type ProductRow = {
  id: string;
  name: string;
  price: number;
  image_url: string | null;
  sizes: string[] | null;
  delivery_type: DeliveryType | null;
  /** Opcional: não vem do Supabase; usado só na vitrine local. */
  catalog_visual?: JerseyVisualVariant | null;
};
