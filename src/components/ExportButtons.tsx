'use client';

import { InsectObservation } from "@/types";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportButtons({ data }: Readonly<{ data: InsectObservation[] }>) {
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Insect Observations", 14, 16);
    autoTable(doc, {
      startY: 20,
      head: [["Genus", "Species", "Region", "Habitat", "Date", "Tags"]],
      body: data.map(obs => [
        obs.genus,
        obs.species,
        obs.location?.region || "Unknown",
        obs.habitat,
        new Date(obs.dateObserved).toLocaleDateString(),
        obs.tags?.join(", ") || "",
      ]),
    });
    doc.save("insect-observations.pdf");
  };

  return (
    <div className="flex gap-2 my-4">
      <button
        onClick={exportPDF}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Export PDF
      </button>
    </div>
  );
}
