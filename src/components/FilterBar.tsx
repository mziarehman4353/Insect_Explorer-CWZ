'use client';

import { useState } from "react";

interface Props {
  onFilter: (filters: {
    search: string;
    habitat: string;
    tag: string;
  }) => void;
}

export default function FilterBar({ onFilter }: Readonly<Props>) {
  const [search, setSearch] = useState("");
  const [habitat, setHabitat] = useState("");
  const [tag, setTag] = useState("");

  const handleChange = () => {
    onFilter({ search, habitat, tag });
  };

  return (
    <div className="bg-white p-4 rounded-md shadow mb-6 flex flex-col md:flex-row gap-4">
      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="🔍 Search species/genus"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          handleChange();
        }}
        className="p-2 border rounded w-full md:w-1/3"
      />

      {/* 🌱 Habitat */}
      <select
        value={habitat}
        onChange={(e) => {
          setHabitat(e.target.value);
          handleChange();
        }}
        className="p-2 border rounded w-full md:w-1/3"
      >
        <option value="">🌿 All Habitats</option>
        <option value="forest">Forest</option>
        <option value="urban">Urban</option>
        <option value="aquatic">Aquatic</option>
        <option value="farmland">Farmland</option>
      </select>

      {/* 🏷️ Tags */}
      <input
        type="text"
        placeholder="🏷️ Filter by tag (e.g. pollinator)"
        value={tag}
        onChange={(e) => {
          setTag(e.target.value);
          handleChange();
        }}
        className="p-2 border rounded w-full md:w-1/3"
      />
    </div>
  );
}
