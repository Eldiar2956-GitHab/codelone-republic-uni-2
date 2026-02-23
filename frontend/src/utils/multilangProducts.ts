import productsData from '../masTovar_multilang.json';

export interface MultilangProduct {
  id: string;
  name: { ru: string; ky: string };
  price: number;
  unit: { ru: string; ky: string };
  region: { ru: string; ky: string };
  image: string;
  farmer: { ru: string; ky: string };
  description: { ru: string; ky: string };
}

export interface LocalizedProduct {
  id: string;
  name: string;
  price: number;
  unit: string;
  region: string;
  image: string;
  farmer: string;
  description: string;
}

export const getLocalizedProducts = (language: 'ru' | 'ky'): LocalizedProduct[] => {
  return productsData.map((product: MultilangProduct) => ({
    id: product.id,
    name: product.name[language],
    price: product.price,
    unit: product.unit[language],
    region: product.region[language],
    image: product.image,
    farmer: product.farmer[language],
    description: product.description[language]
  }));
};

export const getLocalizedProduct = (product: MultilangProduct, language: 'ru' | 'ky'): LocalizedProduct => {
  return {
    id: product.id,
    name: product.name[language],
    price: product.price,
    unit: product.unit[language],
    region: product.region[language],
    image: product.image,
    farmer: product.farmer[language],
    description: product.description[language]
  };
};
