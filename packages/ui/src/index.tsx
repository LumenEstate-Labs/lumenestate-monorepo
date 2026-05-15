import type { Property } from "@lumenestate/types";

export function PropertyCard({ property }: { property: Property }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <h3 className="font-semibold text-gray-800">{property.title}</h3>
      <p className="mt-1 text-sm text-gray-500">{property.priceXLM.toLocaleString()} XLM</p>
      <span
        className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
          property.listed ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
        }`}
      >
        {property.listed ? "Listed" : "Unlisted"}
      </span>
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
    </div>
  );
}
