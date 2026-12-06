"use client";

import { useState } from "react";
import type { Product } from "@/types/product";
import ProductGrid from "./ProductGrid";

interface ProductCatalogProps {
  products: Product[];
}

export default function ProductCatalog({ products }: ProductCatalogProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const brands = Array.from(new Set(products.map((product) => product.brand))).sort(
    (first, second) => first.localeCompare(second),
  );
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesQuery =
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.brand.toLowerCase().includes(normalizedQuery);
    const matchesBrand = !selectedBrand || product.brand === selectedBrand;

    return matchesQuery && matchesBrand;
  });

  return (
    <div>
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <label
            htmlFor="product-search"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Search products
          </label>
          <input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by name or brand"
            className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-foreground shadow-sm placeholder:text-muted focus:border-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div>
          <label
            htmlFor="brand-filter"
            className="mb-2 block text-sm font-medium text-foreground"
          >
            Filter by brand
          </label>
          <select
            id="brand-filter"
            value={selectedBrand}
            onChange={(event) => setSelectedBrand(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-foreground shadow-sm focus:border-primary-hover focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">All brands</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : (
        <div
          role="status"
          className="rounded-xl border border-dashed border-border bg-primary-light px-6 py-12 text-center"
        >
          <h3 className="text-lg font-semibold text-foreground">
            No smartphones found
          </h3>
          <p className="mt-2 text-sm text-muted">
            Try a different search or select another brand.
          </p>
        </div>
      )}
    </div>
  );
}
