"use client";

import { useState } from "react";
import { InsectObservation } from "@/types";
import { v4 as uuidv4 } from "uuid";
import Image from "next/image";


export default function ImageUploadForm({
  onAdd,
}: Readonly<{
  onAdd: (data: InsectObservation) => void;
}>) {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [genus, setGenus] = useState("");
  const [species, setSpecies] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleSubmit = async () => {
    if (!file || !genus || !species) {
      alert("Please fill all fields and upload an image");
      return;
    }

    setLoading(true);

    try {
      // Simulate a delay
      await new Promise((res) => setTimeout(res, 500));

      // Create mock observation object
      const observation: InsectObservation = {
        id: uuidv4(),
        genus,
        species,
        imageUrl: preview || "", // using local preview as "imageUrl"
        createdAt: new Date().toISOString(),
        location: {
          region: "",
          latitude: 0,
          longitude: 0
        },
        habitat: "",
        dateObserved: "",
        tags: [],
        behavior: "",
        classification: {
          kingdom: "",
          phylum: "",
          class: "",
          order: "",
          family: "",
          genus: "",
          species: ""
        }
      };

      alert("✅ Observation saved locally!");

      onAdd(observation);

      // Reset form
      setPreview(null);
      setFile(null);
      setGenus("");
      setSpecies("");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("❌ Upload failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow max-w-lg">
      <h2 className="font-semibold text-lg mb-2">📝 Add New Observation</h2>

      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="mb-2"
      />

      {preview && (
        <Image
          src={preview}
          alt="preview"
          className="mb-2 rounded h-40 object-cover"
        />
      )}

      <input
        placeholder="Genus"
        value={genus}
        onChange={(e) => setGenus(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />
      <input
        placeholder="Species"
        value={species}
        onChange={(e) => setSpecies(e.target.value)}
        className="w-full p-2 border rounded mb-2"
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`${
          loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        } text-white px-4 py-2 rounded w-full`}
      >
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
