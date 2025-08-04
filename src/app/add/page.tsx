'use client';

import ImageUploadForm from "@/components/ImageUploadForm";

export default function AddPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">Add New Observation</h1>
      <ImageUploadForm
        onAdd={() => {
          alert("✅ Observation uploaded to Firebase!");
        }}
      />
    </main>
  );
}
