import type { Product } from "@/types/product";
import { productImageAssets } from "./product-image-assets";

// Static demo catalog data; replace with verified product details before launch.
export const products: Product[] = [
  {
    id: "apple-iphone-15-pro",
    slug: "apple-iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    price: 12990,
    oldPrice: 13990,
    images: [productImageAssets["apple-iphone-15-pro"].url],
    description:
      "Demo listing for Apple's iPhone 15 Pro, featuring a titanium design and an advanced camera system.",
    specifications: {
      ram: "8 GB",
      storage: "256 GB",
      display: "6.1-inch Super Retina XDR OLED, 120 Hz",
      camera: "48 MP main, 12 MP ultra wide, 12 MP telephoto",
      battery: "3274 mAh",
      processor: "Apple A17 Pro",
    },
    colors: [
      { name: "Natural Titanium", hex: "#8f8d86" },
      { name: "Blue Titanium", hex: "#39485c" },
      { name: "Black Titanium", hex: "#3c3b39" },
    ],
    isAvailable: true,
  },
  {
    id: "apple-iphone-15",
    slug: "apple-iphone-15",
    name: "iPhone 15",
    brand: "Apple",
    price: 8990,
    images: [productImageAssets["apple-iphone-15"].url],
    description:
      "Demo listing for Apple's iPhone 15 with a bright OLED display and a dual-camera system.",
    specifications: {
      ram: "6 GB",
      storage: "128 GB",
      display: "6.1-inch Super Retina XDR OLED, 60 Hz",
      camera: "48 MP main, 12 MP ultra wide",
      battery: "3349 mAh",
      processor: "Apple A16 Bionic",
    },
    colors: [
      { name: "Black", hex: "#272727" },
      { name: "Blue", hex: "#bfd3e6" },
      { name: "Pink", hex: "#f2c6cb" },
    ],
    isAvailable: true,
  },
  {
    id: "samsung-galaxy-s24-ultra",
    slug: "samsung-galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    brand: "Samsung",
    price: 14990,
    oldPrice: 15990,
    images: [productImageAssets["samsung-galaxy-s24-ultra"].url],
    description:
      "Demo listing for Samsung's Galaxy S24 Ultra, with an S Pen, high-resolution cameras, and a large display.",
    specifications: {
      ram: "12 GB",
      storage: "256 GB",
      display: "6.8-inch Dynamic AMOLED 2X, 120 Hz",
      camera: "200 MP main, 12 MP ultra wide, 50 MP and 10 MP telephoto",
      battery: "5000 mAh",
      processor: "Qualcomm Snapdragon 8 Gen 3 for Galaxy",
    },
    colors: [
      { name: "Titanium Gray", hex: "#777773" },
      { name: "Titanium Black", hex: "#343434" },
      { name: "Titanium Violet", hex: "#6b6177" },
    ],
    isAvailable: true,
  },
  {
    id: "samsung-galaxy-a55",
    slug: "samsung-galaxy-a55",
    name: "Galaxy A55 5G",
    brand: "Samsung",
    price: 4290,
    images: [productImageAssets["samsung-galaxy-a55"].url],
    description:
      "Demo listing for Samsung's Galaxy A55 5G, a mid-range phone with a Super AMOLED display.",
    specifications: {
      ram: "8 GB",
      storage: "256 GB",
      display: "6.6-inch Super AMOLED, 120 Hz",
      camera: "50 MP main, 12 MP ultra wide, 5 MP macro",
      battery: "5000 mAh",
      processor: "Samsung Exynos 1480",
    },
    colors: [
      { name: "Awesome Navy", hex: "#293547" },
      { name: "Awesome Iceblue", hex: "#b7d0d5" },
      { name: "Awesome Lilac", hex: "#c5b9d1" },
    ],
    isAvailable: true,
  },
  {
    id: "xiaomi-14",
    slug: "xiaomi-14",
    name: "Xiaomi 14",
    brand: "Xiaomi",
    price: 9990,
    images: [productImageAssets.xiaomi14.url],
    description:
      "Demo listing for Xiaomi 14, featuring Leica-tuned cameras and a compact flagship display.",
    specifications: {
      ram: "12 GB",
      storage: "512 GB",
      display: "6.36-inch LTPO AMOLED, 120 Hz",
      camera: "50 MP main, 50 MP ultra wide, 50 MP telephoto",
      battery: "4610 mAh",
      processor: "Qualcomm Snapdragon 8 Gen 3",
    },
    colors: [
      { name: "Jade Green", hex: "#54765e" },
      { name: "Black", hex: "#282828" },
      { name: "White", hex: "#e7e7e5" },
    ],
    isAvailable: true,
  },
  {
    id: "redmi-note-13-pro-5g",
    slug: "redmi-note-13-pro-5g",
    name: "Redmi Note 13 Pro 5G",
    brand: "Redmi",
    price: 3490,
    oldPrice: 3790,
    images: [],
    description:
      "Demo listing for Redmi Note 13 Pro 5G, with a high-resolution main camera and a 1.5K AMOLED display.",
    specifications: {
      ram: "8 GB",
      storage: "256 GB",
      display: "6.67-inch AMOLED, 120 Hz",
      camera: "200 MP main, 8 MP ultra wide, 2 MP macro",
      battery: "5100 mAh",
      processor: "Qualcomm Snapdragon 7s Gen 2",
    },
    colors: [
      { name: "Midnight Black", hex: "#252525" },
      { name: "Aurora Purple", hex: "#887f9c" },
      { name: "Ocean Teal", hex: "#418184" },
    ],
    isAvailable: true,
  },
];
