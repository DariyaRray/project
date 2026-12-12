import { Line, LineChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import type { Factory } from '@/data/factories';
import { computeMetrics, projectionData } from '@/lib/calc';

interface ProjectionChartProps {
  factory: Factory;
  investment: number;
}

export default function ProjectionChart({ factory, investment }: ProjectionChartProps) {
  const metrics = computeMetrics(factory, investment);
  const data = projectionData(factory, metrics, investment);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d9dee1" />
          <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#4a545c' }} />
          <YAxis tick={{ fontSize: 12, fill: '#4a545c' }} unit=" тыс." width={72} />
          <Tooltip
            formatter={(value: unknown, name: unknown) => [`${value} тыс. руб.`, String(name)]}
            labelStyle={{ fontWeight: 700 }}
          />
          <Legend wrapperStyle={{ fontSize: 13 }} />
          <ReferenceLine y={0} stroke="#919ea7" />
          <Line
            type="monotone"
            dataKey="Затраты"
            stroke="#3e464d"
            strokeWidth={2.5}
            dot={{ r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="Экономия"
            stroke="#1f7e5e"
            strokeWidth={2.5}
            dot={{ r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="Чистый_эффект"
            name="Чистый эффект"
            stroke="#57b78e"
            strokeWidth={2}
            strokeDasharray="6 4"
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
