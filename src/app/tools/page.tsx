'use client';

import { useEffect, useState } from "react";
import { InsectObservation } from "@/types";
import FilterBar from "@/components/FilterBar";
import SpeciesCard from "@/components/SpeciesCard";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ToolsPage() {
  const [allObservations, setAllObservations] = useState<InsectObservation[]>([]);
  const [filters, setFilters] = useState({ search: "", habitat: "", tag: "" });
  const [loading, setLoading] = useState(true);

  // ✅ Load data from local JSON file
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/observations.json");
        const data = await res.json();
        setAllObservations(data as InsectObservation[]);
      } catch (err) {
        console.error("Error loading observations from JSON:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filtered = allObservations.filter((obs) => {
    const matchSpecies =
      obs.species.toLowerCase().includes(filters.search.toLowerCase()) ||
      obs.genus.toLowerCase().includes(filters.search.toLowerCase());
    const matchHabitat = filters.habitat ? obs.habitat === filters.habitat : true;
    const matchTag = filters.tag
      ? obs.tags?.some((t: string) =>
          t.toLowerCase().includes(filters.tag.toLowerCase())
        )
      : true;
    return matchSpecies && matchHabitat && matchTag;
  });

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Insect Observations", 14, 16);
    autoTable(doc, {
      startY: 20,
      head: [["Genus", "Species", "Region", "Habitat", "Date", "Tags"]],
      body: filtered.map((obs) => [
        obs.genus,
        obs.species,
        obs.location?.region || "Unknown",
        obs.habitat,
        new Date(obs.dateObserved).toLocaleDateString(),
        obs.tags?.join(", ") || "",
      ]),
    });
    doc.save("filtered-observations.pdf");
  };

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">Filter & Export</h1>

      {loading ? (
        <p className="text-gray-600">Loading observations...</p>
      ) : (
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: Species Grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
            {filtered.map((obs) => (
              <SpeciesCard key={obs.id} observation={obs} />
            ))}
          </div>

          {/* Right: Filter/Export Box */}
          <div className="w-full md:w-[300px]">
            <div className="sticky top-24 bg-white shadow rounded p-4 border border-gray-200">
              <h2 className="text-lg font-semibold mb-3">Search Options</h2>
              <FilterBar onFilter={setFilters} />
              <button
                onClick={exportPDF}
                className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
              >
                Export PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
