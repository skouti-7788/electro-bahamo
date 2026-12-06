"use client";

/* eslint-disable @next/next/no-img-element -- Demo image URLs are not configured in next/image remotePatterns. */

import { useState } from "react";
import { getProductImageAsset } from "@/data/product-image-assets";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(images[0] ?? "");
  const mainImage = images.includes(selectedImage) ? selectedImage : images[0];
  const imageAsset = mainImage ? getProductImageAsset(mainImage) : undefined;

  return (
    <section aria-label={`${productName} image gallery`} className="space-y-4">
      <figure>
        <div className="relative aspect-square overflow-hidden rounded-xl bg-primary-light">
          {mainImage ? (
            <img
              src={mainImage}
              alt={productName}
              width={800}
              height={800}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-muted">
              No images available
            </div>
          )}
        </div>
        {imageAsset && (
          <figcaption className="mt-2 text-xs leading-5 text-muted">
            Photo:{" "}
            <a
              href={imageAsset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-400 underline-offset-2 hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
            >
              {imageAsset.title} by {imageAsset.creator}
            </a>
            {" · "}
            <a
              href={imageAsset.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-zinc-400 underline-offset-2 hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
            >
              {imageAsset.licenseName}
            </a>
            {" · Wikimedia Commons"}
          </figcaption>
        )}
      </figure>

      {images.length > 0 && (
        <ul aria-label="Product images" className="flex flex-wrap gap-3">
          {images.map((image, index) => (
            <li key={`${image}-${index}`}>
              <button
                type="button"
                aria-label={`Show image ${index + 1} of ${productName}`}
                aria-pressed={image === mainImage}
                onClick={() => setSelectedImage(image)}
                className={`relative h-20 w-20 overflow-hidden rounded-lg border-2 bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover ${
                  image === mainImage ? "border-primary" : "border-transparent"
                }`}
              >
                <img
                  src={image}
                  alt=""
                  width={200}
                  height={200}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
