"use client";

import { InsectObservation } from "@/types";
import Image from "next/image";
import { FaMapMarkerAlt } from "react-icons/fa";

export default function SpeciesCard({
  observation,
}: Readonly<{
  observation: InsectObservation;
}>) {
  const {
    species,
    genus,
    imageUrl,
    location,
    habitat,
    dateObserved,
    behavior,
    observer,
    classification,
    keyTraits,
  } = observation;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="relative w-full h-64">
        <Image
          src={imageUrl || "/fallback-insect.jpg"}
          alt={species}
          fill
          className="object-cover object-center"
          loading="lazy"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/fallback-insect.jpg";
          }}
        />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold mb-1 italic">
          {genus} <span className="not-italic">{species}</span>
        </h2>
        <p className="text-gray-600 text-sm mb-1 capitalize">
          Habitat: {habitat.replace(/_/g, " ")}
        </p>
        <p className="text-gray-600 text-sm mb-1">
          Observed on: {new Date(dateObserved).toLocaleDateString()}
        </p>
        {behavior && (
          <p className="text-gray-600 text-sm mb-1">Behavior: {behavior}</p>
        )}
        {keyTraits && (
          <p className="text-gray-600 text-sm mb-1">Key Traits: {keyTraits}</p>
        )}
        {observer && (
          <p className="text-gray-600 text-sm mb-1">Observer: {observer}</p>
        )}
        <p className="text-gray-600 text-sm mb-1">
          <FaMapMarkerAlt className="inline mr-1" />
          {location.region} ({location.latitude.toFixed(2)},{" "}
          {location.longitude.toFixed(2)})
        </p>

        <details className="mt-2 cursor-pointer text-sm text-blue-700">
          <summary className="font-semibold">📚 Full Classification</summary>
          <ul className="ml-4 mt-1 list-disc text-gray-700">
            <li>Kingdom: {classification.kingdom}</li>
            <li>Phylum: {classification.phylum}</li>
            <li>Class: {classification.class}</li>
            <li>Order: {classification.order}</li>
            <li>Family: {classification.family}</li>
            <li>Genus: {classification.genus}</li>
            <li>Species: {classification.species}</li>
          </ul>
        </details>
      </div>
    </div>
  );
}
