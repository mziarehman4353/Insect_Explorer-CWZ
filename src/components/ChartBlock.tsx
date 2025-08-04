'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { InsectObservation } from "@/types";

const COLORS = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7f50",
  "#00c49f",
  "#ffb6b9",
  "#a29bfe",
];

export default function ChartBlock({ data }: Readonly<{ data: InsectObservation[] }>) {
  // 🔢 Group by habitat
  const habitatData = Object.entries(
    data.reduce((acc, obs) => {
      acc[obs.habitat] = (acc[obs.habitat] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  ).map(([habitat, count]) => ({ habitat, count }));

  // 🔢 Group by tag
  const tagCountMap = data.reduce((acc, obs) => {
    obs.tags?.forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {} as Record<string, number>);

  const tagData = Object.entries(tagCountMap).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Bar Chart: Habitat */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h2 className="text-lg font-semibold mb-2">Observations by Habitat</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={habitatData}>
            <XAxis dataKey="habitat" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="count" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart: Tags */}
      <div className="bg-white rounded-lg p-4 shadow-md">
        <h2 className="text-lg font-semibold mb-2">Tag Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={tagData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {tagData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
