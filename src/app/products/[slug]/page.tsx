import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ProductGallery from "@/components/products/ProductGallery";
import ProductSpecs from "@/components/products/ProductSpecs";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="rounded-sm text-muted transition-colors hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted">
                /
              </li>
              <li>
                <Link
                  href="/products"
                  className="rounded-sm text-muted transition-colors hover:text-orange-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted">
                /
              </li>
              <li aria-current="page" className="font-medium text-foreground">
                {product.name}
              </li>
            </ol>
          </nav>

          <Link
            href="/products"
            className="mt-6 inline-flex min-h-10 items-center rounded-sm text-sm font-semibold text-orange-900 transition-colors hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-hover"
          >
            Back to Products
          </Link>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />

            <div className="py-1">
              <p className="text-sm font-semibold uppercase tracking-wide text-muted">
                {product.brand}
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {product.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <p className="text-2xl font-bold text-foreground">
                  {formatPrice(product.price)}
                </p>
                {product.oldPrice !== undefined && (
                  <del className="text-base text-muted">
                    {formatPrice(product.oldPrice)}
                  </del>
                )}
              </div>

              <p className="mt-5 text-base leading-7 text-muted">
                {product.description}
              </p>

              <p
                className={`mt-5 inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                  product.isAvailable
                    ? "bg-emerald-50 text-emerald-800"
                    : "bg-red-50 text-red-800"
                }`}
              >
                {product.isAvailable ? "Available" : "Out of stock"}
              </p>

              <section
                aria-labelledby="product-colors-heading"
                className="mt-8"
              >
                <h2
                  id="product-colors-heading"
                  className="text-base font-semibold text-foreground"
                >
                  Available colors
                </h2>
                {product.colors.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-3">
                    {product.colors.map((color) => (
                      <li
                        key={color.name}
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-2 text-sm text-foreground"
                      >
                        <span
                          aria-hidden="true"
                          className="h-4 w-4 rounded-full border border-border"
                          style={{ backgroundColor: color.hex }}
                        />
                        {color.name}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">
                    No color options are listed.
                  </p>
                )}
              </section>
            </div>
          </div>

          <section
            aria-labelledby="product-specifications-heading"
            className="mt-12 border-t border-border pt-10 sm:mt-16"
          >
            <h2
              id="product-specifications-heading"
              className="mb-6 text-2xl font-bold tracking-tight text-foreground"
            >
              Technical specifications
            </h2>
            <ProductSpecs specifications={product.specifications} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
