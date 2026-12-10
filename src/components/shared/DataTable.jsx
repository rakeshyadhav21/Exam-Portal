const DataTable = ({
  columns = [],
  data = [],
  getRowKey,
  emptyMessage = "No records found.",
}) => (
  <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
    <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
      <thead className="bg-slate-50">
        <tr>
          {columns.map((column) => (
            <th
              key={column.key}
              scope="col"
              className="whitespace-nowrap px-5 py-3 font-semibold text-slate-600"
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {data.length > 0 ? (
          data.map((row, rowIndex) => (
            <tr
              key={getRowKey ? getRowKey(row) : row.id ?? row._id ?? rowIndex}
              className="hover:bg-slate-50"
            >
              {columns.map((column) => (
                <td key={column.key} className="whitespace-nowrap px-5 py-3.5 text-slate-700">
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={columns.length || 1} className="px-5 py-10 text-center text-slate-500">
              {emptyMessage}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

export default DataTable;
