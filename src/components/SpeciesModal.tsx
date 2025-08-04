'use client';

import { InsectObservation } from '@/types';
import { Dialog } from '@headlessui/react';
import Image from 'next/image';

interface SpeciesModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: InsectObservation | null;
}

export default function SpeciesModal({
  isOpen,
  onClose,
  data,
}: Readonly<SpeciesModalProps>) {
  if (!data) return null;

  const {
    genus,
    species,
    imageUrl,
    behavior = 'Unknown',
    dateObserved,
    location,
    tags = [],
    habitat,
    observer = 'Unknown',
    keyTraits = 'Not provided',
    classification = {
      kingdom: '-',
      phylum: '-',
      class: '-',
      order: '-',
      family: '-',
      genus: '-',
      species: '-',
    },
  } = data;

  const formattedDate = new Date(dateObserved).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const fallbackImage = '/fallback-insect.jpg';

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-gray-200">
          {/* Image */}
          <div className="relative w-full h-60 sm:h-72 md:h-80 rounded-t-xl overflow-hidden">
            <Image
              src={imageUrl || fallbackImage}
              alt={`${genus} ${species}`}
              layout="fill"
              objectFit="cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = fallbackImage;
              }}
              className="rounded-t-xl"
            />
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            <h2 className="text-2xl font-bold text-gray-800">
              {genus} <span className="italic">{species}</span>
            </h2>

            <div className="text-sm text-gray-700 space-y-1">
              <p> <strong>Observed:</strong> {formattedDate}</p>
              <p> <strong>Location:</strong> {location?.region || 'Unknown'} ({habitat})</p>
              <p> <strong>Observer:</strong> {observer}</p>
            </div>

            <p><strong>Behavior:</strong> {behavior}</p>
            <p><strong>Key Traits:</strong> {keyTraits}</p>

            <div>
              <h4 className="font-semibold mb-1">🧬 Classification:</h4>
              <ul className="text-sm list-disc list-inside ml-2 space-y-0.5">
                <li><strong>Kingdom:</strong> {classification.kingdom}</li>
                <li><strong>Phylum:</strong> {classification.phylum}</li>
                <li><strong>Class:</strong> {classification.class}</li>
                <li><strong>Order:</strong> {classification.order}</li>
                <li><strong>Family:</strong> {classification.family}</li>
                <li><strong>Genus:</strong> {classification.genus}</li>
                <li><strong>Species:</strong> {classification.species}</li>
              </ul>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-3">
              {tags.length > 0 ? (
                tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))
              ) : (
                <span className="text-xs text-gray-400 italic">No tags</span>
              )}
            </div>

            {/* Close button */}
            <div className="text-right mt-5">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
