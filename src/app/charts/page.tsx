'use client';

import { useEffect, useState } from "react";
import { InsectObservation } from "@/types";
import ChartBlock from "@/components/ChartBlock";
import sampleData from "@/data/observations.json"; // ✅ import local data

export default function ChartsPage() {
  const [data, setData] = useState<InsectObservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const load = async () => {
      setTimeout(() => {
        setData(sampleData); // ✅ use local data
        setLoading(false);
      }, 500); // Simulate delay
    };

    load();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">📊 Insect Observation Analytics</h1>
      {loading ? (
        <p className="text-gray-600">Loading charts...</p>
      ) : (
        <ChartBlock data={data} />
      )}
    </main>
  );
}
