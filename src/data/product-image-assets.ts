export interface ProductImageAsset {
  url: string;
  title: string;
  creator: string;
  sourceUrl: string;
  licenseName: string;
  licenseUrl: string;
}

const creativeCommonsBySa = {
  licenseName: "CC BY-SA 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
};

export const productImageAssets: Record<string, ProductImageAsset> = {
  "apple-iphone-15-pro": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Apple_iPhone_15_Pro.jpg/960px-Apple_iPhone_15_Pro.jpg",
    title: "Apple iPhone 15 Pro.jpg",
    creator: "IPHONE 15",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Apple_iPhone_15_Pro.jpg",
    ...creativeCommonsBySa,
  },
  "apple-iphone-15": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Back_of_iPhone_15.jpg/960px-Back_of_iPhone_15.jpg",
    title: "Back of iPhone 15.jpg",
    creator: "ThePhotoGraphIc",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Back_of_iPhone_15.jpg",
    ...creativeCommonsBySa,
  },
  "samsung-galaxy-s24-ultra": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Samsung_Galaxy_S24_Ultra_with_retail_box%2C_front.jpg/960px-Samsung_Galaxy_S24_Ultra_with_retail_box%2C_front.jpg",
    title: "Samsung Galaxy S24 Ultra with retail box, front.jpg",
    creator: "Benlisquare",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_S24_Ultra_with_retail_box,_front.jpg",
    ...creativeCommonsBySa,
  },
  "samsung-galaxy-a55": {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Samsung_Galaxy_A55_5G_2024.jpg/960px-Samsung_Galaxy_A55_5G_2024.jpg",
    title: "Samsung Galaxy A55 5G 2024.jpg",
    creator: "Captainmorlypogi1959",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Samsung_Galaxy_A55_5G_2024.jpg",
    ...creativeCommonsBySa,
  },
  xiaomi14: {
    url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Xiaomi_14_%28July_10%2C_2026%29.jpg/960px-Xiaomi_14_%28July_10%2C_2026%29.jpg",
    title: "Xiaomi 14 (July 10, 2026).jpg",
    creator: "茅野ふたば",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Xiaomi_14_(July_10,_2026).jpg",
    ...creativeCommonsBySa,
  },
};

export function getProductImageAsset(url: string) {
  return Object.values(productImageAssets).find((asset) => asset.url === url);
}
