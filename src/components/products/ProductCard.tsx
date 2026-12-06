"use client";

/* eslint-disable @next/next/no-img-element -- Licensed remote images are used without Next.js image optimization. */

import { useState } from "react";
import Link from "next/link";
// import { getProductImageAsset } from "@/data/product-image-assets";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.images[0];
  const [imageUnavailable, setImageUnavailable] = useState(false);
  // const imageAsset = image ? getProductImageAsset(image) : undefined;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm">
      <figure
        className="eb-product-stage group relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-orange-light"
      >
        {image && !imageUnavailable ? (
          <div className="eb-product-floating-visual">
            <img
              src={image}
              alt={`${product.brand} ${product.name} smartphone`}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
              onError={() => setImageUnavailable(true)}
              className="eb-product-photo"
            />
          </div>
        ) : (
          <div
            role="img"
            aria-label={`${product.brand} ${product.name} illustrative smartphone mockup; product photo unavailable`}
            className="eb-product-floating-mockup"
          >
            <div className="eb-product-phone">
              <div className="eb-product-screen">
                <div className="eb-product-wallpaper" />
                <span className="eb-product-dynamic-island" />
                <span className="eb-product-camera-lens" />
                <span className="eb-product-home-indicator" />
              </div>
              <span className="eb-product-side-button" />
              <span className="eb-product-volume-button" />
            </div>
          </div>
        )}
        {/* {image && !imageUnavailable && imageAsset && (
          <figcaption className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-center justify-end gap-x-1 bg-white/95 px-2 py-1 text-[10px] leading-4 text-muted">
            <a
              href={imageAsset.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline decoration-zinc-400 underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
            >
              Photo: {imageAsset.title} by {imageAsset.creator}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={imageAsset.licenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm underline decoration-zinc-400 underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
            >
              {imageAsset.licenseName}
            </a>
          </figcaption>
        )} */}
      </figure>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-sm text-muted">{product.brand}</p>
          <h2 className="mt-1 text-lg font-semibold text-foreground">
            {product.name}
          </h2>
        </div>

        <div className="flex flex-wrap items-baseline gap-2">
          <p className="font-semibold text-foreground">
            {formatPrice(product.price)}
          </p>
          {product.oldPrice !== undefined && (
            <del className="text-sm text-muted">
              {formatPrice(product.oldPrice)}
            </del>
          )}
        </div>

        <p
          className={`text-sm font-medium ${
            product.isAvailable ? "text-emerald-700" : "text-red-700"
          }`}
        >
          {product.isAvailable ? "Available" : "Out of stock"}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="mt-auto inline-flex min-h-11 items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
