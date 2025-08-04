'use client';

import { useEffect, useState } from "react";
import SpeciesCard from "@/components/SpeciesCard";
import SpeciesModal from "@/components/SpeciesModal";
import Opening from "@/components/Opening";
import { InsectObservation } from "@/types";

export default function Home() {
  const [showApp, setShowApp] = useState<boolean | null>(null);
  const [observations, setObservations] = useState<InsectObservation[]>([]);
  const [selected, setSelected] = useState<InsectObservation | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("hasSeenOpening");
    setShowApp(hasSeen === "true");
  }, []);

  // ✅ Load from local JSON
  useEffect(() => {
    const fetchLocalData = async () => {
      setLoading(true);
      try {
        const res = await fetch("/observations.json");
        const data = await res.json();
        setObservations(data as InsectObservation[]);
      } catch (error) {
        console.error("Error loading local observations:", error);
      } finally {
        setLoading(false);
      }
    };

    if (showApp) {
      fetchLocalData();
    }
  }, [showApp]);

  if (showApp === null) return null;

  if (!showApp) return <Opening onContinue={() => setShowApp(true)} />;

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-6">
      <div className="max-w-7xl mx-auto">
        {loading ? (
          <p className="text-gray-600 text-center py-8">Loading observations...</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6">
            {observations.map((obs) => (
              <div key={obs.id} className="relative">
                <SpeciesCard observation={obs} />
                <button
                  className="absolute bottom-2 right-2 text-xs bg-black text-white px-2 py-1 rounded hover:bg-gray-800"
                  onClick={() => {
                    setSelected(obs);
                    setIsOpen(true);
                  }}
                >
                  More Info
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <SpeciesModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        data={selected}
      />
    </main>
  );
}
