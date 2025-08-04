'use client';
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { InsectObservation } from "@/types";
const MapBlock = dynamic(() => import('@/components/MapBlock'), { ssr: false });
import sampleData from "@/data/observations.json"; // ✅ Import sample data

export default function MapPage() {
  const [data, setData] = useState<InsectObservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setTimeout(() => {
        setData(sampleData); // ✅ Use local sample data
        setLoading(false);
      }, 500); // Optional: simulate loading delay
    };

    load();
  }, []);

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">📍 Insect Observation Map</h1>
      {loading ? (
        <p className="text-gray-600">Loading map...</p>
      ) : (
        <MapBlock data={data} />
      )}
    </main>
  );
}
