import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Legend,
  Tooltip,
} from "chart.js";
import dayjs from "dayjs";

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Legend, Tooltip);

export default function ReadingsChart({ data }) {
  const labels = data.map((d) => dayjs(d.created_at).format("HH:mm"));
  const temps = data.map((d) => d.temp);
  const hums = data.map((d) => d.hum);

  const ds = {
    labels,
    datasets: [
      { label: "Temp (°C)", data: temps, borderColor: "red" },
      { label: "Humedad (%)", data: hums, borderColor: "blue" },
    ],
  };

  const opts = { responsive: true, maintainAspectRatio: false };

  return (
    <div style={{ height: 320 }}>
      <Line data={ds} options={opts} />
    </div>
  );
}
