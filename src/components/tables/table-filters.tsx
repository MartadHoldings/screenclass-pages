"use client";
import React from "react";
import { Input, Select } from "antd";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

interface TableFiltersProps {
  placeholder?: string;
  /** Show a level dropdown (students only) */
  levels?: { _id: string; name: string }[];
}

const DEBOUNCE_MS = 400;

export const TableFilters = ({
  placeholder = "Search by name, email, SCID or mobile",
  levels,
}: TableFiltersProps) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = React.useTransition();

  const urlSearch = searchParams.get("search") ?? "";
  const [search, setSearch] = React.useState(urlSearch);

  const update = React.useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.set("page", "1"); // reset page on each new search/filter
      startTransition(() => router.push(`${pathname}?${params.toString()}`));
    },
    [router, pathname, searchParams],
  );

  // Debounce search input -> `search` query param
  React.useEffect(() => {
    if (search.trim() === urlSearch) return;
    const t = setTimeout(() => update("search", search.trim()), DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [search, urlSearch, update]);

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <Input.Search
        allowClear
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onSearch={(v) => update("search", v.trim())}
        placeholder={placeholder}
        style={{ width: 340, maxWidth: "100%" }}
      />
      <Select
        allowClear
        placeholder="Status"
        value={searchParams.get("status") || undefined}
        onChange={(v) => update("status", v ?? "")}
        style={{ width: 150 }}
        options={[
          { value: "enabled", label: "Enabled" },
          { value: "disabled", label: "Disabled" },
        ]}
      />
      {levels && (
        <Select
          allowClear
          placeholder="Level"
          value={searchParams.get("level") || undefined}
          onChange={(v) => update("level", v ?? "")}
          style={{ width: 180 }}
          options={levels.map((l) => ({ value: l._id, label: l.name }))}
        />
      )}
    </div>
  );
};
