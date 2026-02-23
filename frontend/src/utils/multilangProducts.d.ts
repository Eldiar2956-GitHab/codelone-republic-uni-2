declare module '*/masTovar_multilang.json' {
  export interface MultilangProduct {
    id: string;
    name: { ru: string; ky: string; en: string };
    price: number;
    unit: { ru: string; ky: string; en: string };
    region: { ru: string; ky: string; en: string };
    image: string;
    farmer: { ru: string; ky: string; en: string };
    description: { ru: string; ky: string; en: string };
  }

  const products: MultilangProduct[];
  export default products;
}
