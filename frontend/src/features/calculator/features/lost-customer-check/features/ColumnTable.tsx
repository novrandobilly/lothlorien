import type { LostCustomerCheckCopy } from "../constants";
import { exampleValue, type ColumnChoice, type ColumnId, type SheetTable } from "../read-file";

interface ColumnTableProps {
  copy: LostCustomerCheckCopy;
  table: SheetTable;
  columns: ColumnChoice;
}

const COLUMNS: ColumnId[] = ["customer", "date", "amount"];

/** Which of the owner's columns we read, with one value from each, so they can see we read it right. */
export function ColumnTable({ copy, table, columns }: ColumnTableProps) {
  return (
    <div>
      <p className="font-semibold">{copy.columnsTitle}</p>
      <div className="mt-3 overflow-x-auto rounded-sm border border-(--line)">
        <table className="w-full text-left">
          <thead className="bg-(--hover) text-(--soft)">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-normal">{copy.columnsHead.need}</th>
              <th scope="col" className="px-4 py-2.5 font-normal">{copy.columnsHead.column}</th>
              <th scope="col" className="px-4 py-2.5 font-normal">{copy.columnsHead.example}</th>
            </tr>
          </thead>
          <tbody>
            {COLUMNS.map((column) => {
              const index = columns[column];
              return (
                <tr key={column} className="border-t border-(--line)">
                  <th scope="row" className="px-4 py-2.5 font-semibold">{copy.needs[column].label}</th>
                  <td className="px-4 py-2.5">
                    {index === -1 ? (
                      <span className="text-[#b91c1c]">{copy.notFound}</span>
                    ) : (
                      table.headers[index] || `#${index + 1}`
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-(--soft)">{index === -1 ? "" : exampleValue(table, index)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
