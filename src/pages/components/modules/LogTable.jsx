import { Card, Button } from "../UI";

export default function LogTable({
  title,
  columns,
  rows,
  query,
  onQueryChange,
  searchPlaceholder = "Search",
  addLabel,
  onAdd,
  controls,
}) {
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
            placeholder={searchPlaceholder}
          />
          {controls}
          {onAdd && (
            <Button variant="accent" onClick={onAdd}>
              {addLabel}
            </Button>
          )}
        </div>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left text-slate-400">
            <tr>
              {columns.map((column) => (
                <th key={column.key} className="pb-2 pr-4">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row.id ?? index} className="border-t border-slate-800 text-slate-200">
                {columns.map((column) => (
                  <td key={column.key} className="py-3 pr-4">
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
