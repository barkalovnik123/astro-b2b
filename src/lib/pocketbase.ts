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

export type Pic = {
  id: string,
  key: string,
  file: string,
  namespace?: string
}

// Хелпер для получения URL файла
export function getImageUrl(
  collectionId: string,
  recordId: string,
  filename: string,
  thumb?: string // опционально: '100x100', '300x300', etc.
) {
  const baseUrl = import.meta.env.POCKETBASE_URL || 'http://127.0.0.1:8090';
  
  let url = `${baseUrl}/api/files/${collectionId}/${recordId}/${filename}`;
  
  if (thumb) {
    url += `?thumb=${thumb}`;
  }
  
  return url;
}