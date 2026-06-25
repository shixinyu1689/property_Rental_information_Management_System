import type { ReactNode } from "react";

interface Column<T> {
  key: string;
  title: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyText: string;
}

export function DataTable<T>({ columns, data, emptyText }: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/45">
      <div className="hidden grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-4 border-b border-white/10 px-5 py-4 text-xs uppercase tracking-[0.25em] text-slate-400 md:grid">
        {columns.map((column) => (
          <div key={column.key}>{column.title}</div>
        ))}
      </div>
      {data.length === 0 ? (
        <div className="px-5 py-10 text-center text-sm text-slate-400">{emptyText}</div>
      ) : (
        <div className="divide-y divide-white/10">
          {data.map((row, index) => (
            <div
              key={index}
              className="grid gap-3 px-5 py-4 text-sm text-slate-200 md:grid-cols-[repeat(auto-fit,minmax(120px,1fr))]"
            >
              {columns.map((column) => (
                <div key={column.key}>
                  <span className="mb-1 block text-[11px] uppercase tracking-[0.2em] text-slate-500 md:hidden">
                    {column.title}
                  </span>
                  {column.render(row)}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
