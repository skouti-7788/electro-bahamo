/* eslint-disable @next/next/no-img-element -- Reuses a licensed remote catalog image directly. */

import Link from "next/link";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProductCatalog from "@/components/products/ProductCatalog";
import { productImageAssets } from "@/data/product-image-assets";
import { products } from "@/data/products";

const brands = Array.from(new Set(products.map((product) => product.brand)));
const heroImage = productImageAssets["apple-iphone-15-pro"];

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="eb-hero text-foreground"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-4 px-4 py-10 sm:px-6 sm:py-14 lg:min-h-[38rem] lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-12">
            <div className="max-w-xl">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-800">
                ELECTRO BAHAMO
              </p>
              <h1
                id="hero-heading"
                className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
              >
                Find your next smartphone.
              </h1>
              <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
                Discover the latest smartphones from Apple, Samsung, Xiaomi
                and more. Compare features and find the right device for your
                needs.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="#products"
                  className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-hover"
                >
                  Explore Smartphones
                </Link>
                <Link
                  href="#brands"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-hover"
                >
                  Discover Brands
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <figure className="eb-hero-visual">
              <div className="eb-hero-photo-wrap">
                <img
                  src={heroImage.url}
                  alt="Apple iPhone 15 Pro shown from multiple angles and in several finishes"
                  width={960}
                  height={720}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="eb-hero-photo"
                />
              </div>
              <figcaption className="eb-hero-credit">
                 {/* <a
                  href={heroImage.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-400 underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
                >
                   Photo: {heroImage.title} by {heroImage.creator}
                </a> 
                <span aria-hidden="true">·</span>
                <a
                  href={heroImage.licenseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-zinc-400 underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
                >
                  {heroImage.licenseName}
                </a>*/}
              </figcaption>
            </figure>
          </div>
        </section>

        <section
          id="brands"
          aria-labelledby="brands-heading"
          className="border-y border-border bg-white"
        >
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <h2
              id="brands-heading"
              className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted sm:text-left"
            >
              Brands in our catalog
            </h2>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 sm:justify-between">
              {brands.map((brand) => (
                <li
                  key={brand}
                  className="text-base font-semibold tracking-wide text-foreground sm:text-lg"
                >
                  {brand}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="products"
          aria-labelledby="products-heading"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        >
          <div className="mb-8 max-w-2xl">
            <h2
              id="products-heading"
              className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Explore our smartphones
            </h2>
            <p className="mt-3 text-base leading-7 text-muted">
              Browse the catalog, search by name or brand, or filter by
              manufacturer.
            </p>
          </div>
          <ProductCatalog products={products} />
        </section>
      </main>
      <Footer />
    </>
  );
}
