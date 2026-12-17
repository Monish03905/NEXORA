export type ProductCategory = "audio" | "wearables" | "footwear" | "workspace";

export type RegionCode = "US" | "IN" | "EU" | "UK" | "JP";

export type LanguageCode = "en" | "hi" | "es" | "fr" | "ja";

export type ProductVisual =
  | "headphones"
  | "earbuds"
  | "speaker"
  | "watch"
  | "shoe"
  | "lamp"
  | "chair";

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  priceUsd: number;
  visual: ProductVisual;
  tags: string[];
  sourceScreen: string;
}

export interface CartLine {
  productId: string;
  quantity: number;
}

export interface DeliveryAddress {
  name: string;
  street: string;
  city: string;
}

export type CourierSpeed = "express" | "priority" | "eco";
