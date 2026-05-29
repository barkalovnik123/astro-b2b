// src/lib/pocketbase.ts
import PocketBase from 'pocketbase';

export function getPocketBase(): PocketBase {
  const url = import.meta.env.POCKETBASE_URL || 'http://127.0.0.1:8090';
  const pb = new PocketBase(url);
  
  pb.autoCancellation(false);
  
  return pb;
}

export type Product = {
  id: string;
  name_ru: string;
  name_en: string;
  slug: string;
  description_ru: string;
  description_en: string;
  price: number;
  images: string[];
  category: string;
  specs: Record<string, string>;
  seo_title?: string;
  seo_description?: string;
  created: string;
  updated: string;
};

export type Category = {
  id: string;
  name_ru: string;
  name_en: string;
  slug: string;
  parent: string | null;
  icon: string;
};

export type Translation = {
    id: string,
    key: string,
    ru: string,
    en: string,
    namespace?: string,
    created: string,
    updated: string
}