import dayjs from "dayjs";

export default function ReadingsTable({ data }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-4 py-3 font-medium">ID</th>
            <th className="px-4 py-3 font-medium">Fecha</th>
            <th className="px-4 py-3 font-medium">Temp (°C)</th>
            <th className="px-4 py-3 font-medium">Humedad (%)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="px-4 py-3">{row.id}</td>
              <td className="px-4 py-3">
                {dayjs(row.created_at).format("YYYY-MM-DD HH:mm")}
              </td>
              <td className="px-4 py-3">{row.temp}</td>
              <td className="px-4 py-3">{row.hum}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
