import { useEffect, useMemo, useState } from "react";
import dayjs from "dayjs";
import { fetchReadings } from "./lib/api";
import { downloadCSV } from "./lib/csv";
import ReadingsChart from "./components/ReadingsChart";

function Th({ k, sortKey, sortDir, onSort, children }) {
  const active = sortKey === k;
  return (
    <th className="px-6 py-4 font-medium">
      <button
        className={`inline-flex items-center gap-1 ${
          active ? "text-slate-900" : "text-slate-600"
        }`}
        onClick={() => onSort(k)}
        title="Ordenar"
      >
        {children}
        {active && <span>{sortDir === "asc" ? "▲" : "▼"}</span>}
      </button>
    </th>
  );
}

function TableWithSorting({ data, sortKey, sortDir, onSort }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            {/* ID oculto en la tabla */}
            <Th
              k="created_at"
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={onSort}
            >
              Fecha
            </Th>
            <Th k="temp" sortKey={sortKey} sortDir={sortDir} onSort={onSort}>
              Temp (°C)
            </Th>
            <Th k="hum" sortKey={sortKey} sortDir={sortDir} onSort={onSort}>
              Humedad (%)
            </Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-slate-50/60">
              <td className="px-6 py-4">
                {dayjs(row.created_at).format("YYYY-MM-DD HH:mm")}
              </td>
              <td className="px-6 py-4">{row.temp}</td>
              <td className="px-6 py-4">{row.hum}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function App() {
  const [limit, setLimit] = useState(20);
  const [page, setPage] = useState(0);
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const [sortKey, setSortKey] = useState("created_at");
  const [sortDir, setSortDir] = useState("desc");

  const offset = page * limit;

  useEffect(() => {
    setLoading(true);
    setErr(null);
    fetchReadings({
      limit,
      offset,
      start: start || undefined,
      end: end || undefined,
    })
      .then((rows) => setData(rows))
      .catch((e) => setErr(e.message))
      .finally(() => setLoading(false));
  }, [limit, offset, start, end]);

  const sortedData = useMemo(() => {
    if (!data) return null;
    const copy = [...data];
    copy.sort((a, b) => {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (sortKey === "created_at") {
        va = new Date(va).getTime();
        vb = new Date(vb).getTime();
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });
    return copy;
  }, [data, sortKey, sortDir]);

  function toggleSort(key) {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  }

  const toInputValue = (iso) =>
    iso ? dayjs(iso).format("YYYY-MM-DDTHH:mm") : "";
  const fromInputValue = (val) => (val ? dayjs(val).toISOString() : "");

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-5xl mx-auto py-4 px-6 flex items-center gap-3">
          <span className="text-2xl">🌡️</span>
          <h1 className="text-2xl font-bold text-teal-600">
            Monitor de temperatura y humedad
          </h1>
        </div>
      </header>

      {/* Main */}
      <main className="px-6 py-10 flex justify-center grow">
        <div className="w-full max-w-5xl space-y-8">
          {/* Controles */}
          <div className="bg-white shadow rounded-2xl p-6 md:p-8">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col">
                <label className="text-sm text-slate-600 mb-1">Inicio</label>
                <input
                  type="datetime-local"
                  className="rounded-lg border-slate-300"
                  value={toInputValue(start)}
                  onChange={(e) => {
                    setPage(0);
                    setStart(fromInputValue(e.target.value));
                  }}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm text-slate-600 mb-1">Fin</label>
                <input
                  type="datetime-local"
                  className="rounded-lg border-slate-300"
                  value={toInputValue(end)}
                  onChange={(e) => {
                    setPage(0);
                    setEnd(fromInputValue(e.target.value));
                  }}
                />
              </div>
              <div className="flex flex-col">
                <label className="text-sm text-slate-600 mb-1">
                  Registros por página
                </label>
                <select
                  className="rounded-lg border-slate-300"
                  value={limit}
                  onChange={(e) => {
                    setPage(0);
                    setLimit(Number(e.target.value));
                  }}
                  title="Registros por página"
                >
                  {[10, 20, 50, 100].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col sm:flex-row items-end justify-end gap-2">
                <button
                  className="px-3 py-2 rounded-lg border border-slate-300 disabled:opacity-40 w-full sm:w-auto"
                  disabled={page === 0 || loading}
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                >
                  ← Anterior
                </button>
                <button
                  className="px-3 py-2 rounded-lg border border-slate-300 disabled:opacity-40 w-full sm:w-auto"
                  disabled={loading || (data && data.length < limit)}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Siguiente →
                </button>
              </div>
            </div>
          </div>

          {/* Errores */}
          {err && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
              Error: {err}
            </div>
          )}

          {/* Chart + Export */}
          <div className="bg-white shadow rounded-2xl p-6 md:p-8">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-lg font-semibold">Últimas lecturas</h2>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="text-slate-500">Orden:</span>
                  <button
                    className="underline"
                    onClick={() => toggleSort("created_at")}
                  >
                    fecha
                  </button>
                  <button
                    className="underline"
                    onClick={() => toggleSort("temp")}
                  >
                    temp
                  </button>
                  <button
                    className="underline"
                    onClick={() => toggleSort("hum")}
                  >
                    hum
                  </button>
                  <span className="text-slate-500">
                    ({sortKey} {sortDir})
                  </span>
                </div>

                <button
                  className="self-start sm:self-auto px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50"
                  onClick={() => downloadCSV(sortedData)}
                  disabled={!sortedData || sortedData.length === 0}
                  title="Exportar CSV"
                >
                  Exportar CSV
                </button>
              </div>
            </div>

            {!data ? (
              <p className="text-slate-500">Cargando…</p>
            ) : data.length > 0 ? (
              <ReadingsChart data={sortedData} />
            ) : (
              <p className="text-slate-500">Sin datos</p>
            )}
          </div>

          {/* Tabla */}
          {data && data.length > 0 && (
            <div className="bg-white shadow rounded-2xl p-6 md:p-8">
              <TableWithSorting
                data={sortedData}
                sortKey={sortKey}
                sortDir={sortDir}
                onSort={toggleSort}
              />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t bg-white">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} • Proyecto IoT
          </p>

          <div className="text-center md:text-right">
            <p className="text-slate-600 mb-2 text-sm">
              ¿Quieres conocer más sobre mí o mis proyectos?
            </p>
            <div className="flex items-center justify-center md:justify-end gap-6">
              <a
                href="https://www.linkedin.com/in/ramonlagegibert/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zM8.5 8.5h3.8v2.1h.05c.53-1 1.82-2.1 3.75-2.1 4 0 4.75 2.63 4.75 6V24h-4v-5.5c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.43-2.12 2.92V24h-4V8.5z" />
                </svg>
                <span className="text-sm">LinkedIn</span>
              </a>

              <a
                href="https://ramonlage-portafolio.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l4 4h4a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2h4l4-4zm0 2.828L9.828 8H4v10h16V8h-5.828L12 4.828zM12 12a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <span className="text-sm">Portafolio</span>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}



