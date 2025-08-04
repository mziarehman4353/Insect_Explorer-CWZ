'use client';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { Card, CardContent } from "@/components/ui/card";

const summaryData = [
  { locality: 'Grassland', morphospecies: 6, total: 19 },
  { locality: 'Mixed Shrubs', morphospecies: 15, total: 24 },
];

export default function CountSummaryChart() {
  return (
    <Card>
      <CardContent className="py-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={summaryData}>
            <XAxis dataKey="locality" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="morphospecies" fill="#8884d8" name="Morphospecies" />
            <Bar dataKey="total" fill="#82ca9d" name="Total Specimens" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
