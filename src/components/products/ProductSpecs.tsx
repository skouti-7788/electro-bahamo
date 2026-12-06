import type { ProductSpecifications } from "@/types/product";

interface ProductSpecsProps {
  specifications: ProductSpecifications;
}

const specificationLabels: { key: keyof ProductSpecifications; label: string }[] =
  [
    { key: "ram", label: "RAM" },
    { key: "storage", label: "Storage" },
    { key: "display", label: "Display" },
    { key: "camera", label: "Camera" },
    { key: "battery", label: "Battery" },
    { key: "processor", label: "Processor" },
  ];

export default function ProductSpecs({
  specifications,
}: ProductSpecsProps) {
  return (
    <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {specificationLabels.map(({ key, label }) => (
        <div key={key} className="rounded-lg border border-border p-4">
          <dt className="text-sm font-medium text-muted">{label}</dt>
          <dd className="mt-1 text-sm text-foreground">{specifications[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
