import type { ProductRow } from "@/types/product";

export const HERO_SHOWCASE: ProductRow[] = [
  {
    id: "hero-amarela-masc",
    name: "Camisa Amarela Masculina",
    price: 149.9,
    image_url: "/amarela masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "yellow_circuit",
  },
  {
    id: "hero-azul-masc",
    name: "Camisa Azul Masculina",
    price: 149.9,
    image_url: "/azul masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "blue_organic",
  },
  {
    id: "hero-amarela-fem",
    name: "Camisa Amarela Feminina",
    price: 149.9,
    image_url: null,
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "fusion_split",
  },
];

/** Grade do catálogo conforme layout/copy da referência. */
export const CATALOG_STATIC: ProductRow[] = [
  {
    id: "cat-amarela-masculina",
    name: "Camisa Amarela Masculina",
    price: 149.9,
    image_url: "/amarela masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "yellow_circuit",
  },
  {
    id: "cat-azul-masculina",
    name: "Camisa Azul Masculina",
    price: 149.9,
    image_url: "/azul masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "blue_organic",
  },
  {
    id: "cat-amarela-feminina",
    name: "Camisa Amarela Feminina",
    price: 149.9,
    image_url: "/feminina amarela.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "fusion_front",
  },
  {
    id: "cat-azul-feminina",
    name: "Camisa Azul Feminina",
    price: 149.9,
    image_url: "/azul femina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "fusion_split",
  },
  {
    id: "cat-amarela-jogador",
    name: "Camisa Amarela Jogador",
    price: 149.9,
    image_url: "/amarela jogador masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "fusion_yellow_core",
  },
  {
    id: "cat-azul-jogador",
    name: "Camisa Azul Jogador",
    price: 149.9,
    image_url: "/azul torcedor masculina.png",
    sizes: ["P", "M", "G", "GG"],
    delivery_type: "pronta_entrega",
    catalog_visual: "blue_organic",
  },
];
