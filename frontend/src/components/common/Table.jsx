import React from "react";

export const Table = ({ headers, data, renderRow, emptyMessage = "No records found" }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-card shadow-subtle border border-customBorder">
      <table className="min-w-full divide-y divide-customBorder">
        <thead className="bg-slate-50">
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                scope="col"
                className="px-6 py-4 text-left text-xs font-semibold text-secondaryText uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-customBorder divide-opacity-60 text-sm text-primaryText">
          {data.length > 0 ? (
            data.map((item, idx) => renderRow(item, idx))
          ) : (
            <tr>
              <td colSpan={headers.length} className="px-6 py-10 text-center text-secondaryText">
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
