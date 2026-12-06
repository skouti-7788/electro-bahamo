export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSpecifications {
  ram: string;
  storage: string;
  display: string;
  camera: string;
  battery: string;
  processor: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  images: string[];
  description: string;
  specifications: ProductSpecifications;
  colors: ProductColor[];
  isAvailable: boolean;
}
