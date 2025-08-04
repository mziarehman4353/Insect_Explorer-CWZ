'use client';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent } from "@/components/ui/card";

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

const distributionLocality1 = [
  { name: 'Orthoptera', value: 57.1 },
  { name: 'Hymenoptera', value: 28.6 },
  { name: 'Odonata', value: 7.1 },
  { name: 'Hemiptera', value: 7.1 },
];

const distributionLocality2 = [
  { name: 'Orthoptera', value: 62.5 },
  { name: 'Hymenoptera', value: 20.8 },
  { name: 'Lepidoptera', value: 12.5 },
  { name: 'Diptera', value: 4.2 },
];

export default function DistributionCharts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardContent className="py-6">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={distributionLocality1}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {distributionLocality1.map((entry) => (
                  <Cell key={`cell-1-${entry.name}`} fill={COLORS[distributionLocality1.findIndex(e => e.name === entry.name) % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="py-6">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={distributionLocality2}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
              >
                {distributionLocality2.map((entry) => (
                  <Cell key={`cell-2-${entry.name}`} fill={COLORS[distributionLocality2.findIndex(e => e.name === entry.name) % COLORS.length]} />
                ))}
              </Pie>
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
