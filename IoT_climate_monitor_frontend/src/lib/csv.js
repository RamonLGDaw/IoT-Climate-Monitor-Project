import dayjs from "dayjs";

export function toCSV(rows) {
  if (!rows || rows.length === 0) return "";

  
  const headers = ["id", "created_at", "temp", "hum"];

 
  const escape = (val) => {
    if (val === null || val === undefined) return "";
    const s = String(val);
    if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };

  const lines = [];
  lines.push(headers.join(",")); // línea cabecera

  for (const r of rows) {
    const created = dayjs(r.created_at).format("YYYY-MM-DD HH:mm:ss");
    const row = [r.id, created, r.temp, r.hum].map(escape).join(",");
    lines.push(row);
  }

  return lines.join("\n");
}

export function downloadCSV(rows, filename = "sensor_data.csv") {
  const csv = toCSV(rows);
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
