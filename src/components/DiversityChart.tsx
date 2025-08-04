'use client';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { Card, CardContent } from "@/components/ui/card";

const diversityData = [
  { metric: 'Shannon', Grassland: 1.29, Shrubs: 1.075 },
  { metric: 'Simpson', Grassland: 0.7135, Shrubs: 0.5725 },
  { metric: 'Evenness', Grassland: 0.90, Shrubs: 0.732 },
];

export default function DiversityChart() {
  return (
    <Card>
      <CardContent className="py-6">
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={diversityData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="metric" />
            <PolarRadiusAxis domain={[0, 1.5]} />
            <Radar name="Grassland" dataKey="Grassland" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
            <Radar name="Shrubs" dataKey="Shrubs" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
