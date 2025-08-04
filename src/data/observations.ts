import { InsectObservation } from "@/types";

export const observations: InsectObservation[] = [
  {
    id: "obs1",
    species: "mellifera",
    genus: "Apis",
    imageUrl: "/insect-images/honeybee.jpg",
    location: {
      region: "Bogor Botanical Garden",
      latitude: -6.5972,
      longitude: 106.8060,
    },
    habitat: "urban",
    dateObserved: "2025-08-03T10:00:00Z",
    tags: ["pollinator", "flying"],
    behavior: "collecting nectar",
    classification: {
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Hymenoptera",
      family: "Apidae",
      genus: "Apis",
      species: "mellifera",
    },
    observer: "Dr. Rika Astuti",
    keyTraits: "Hairy thorax, gentle behavior, large colony size",
  },

  {
    id: "obs2",
    species: "tropica",
    genus: "Vespa",
    imageUrl: "/insect-images/vespa-tropica.jpg",
    location: {
      region: "Cibinong Forest",
      latitude: -6.4696,
      longitude: 106.8530,
    },
    habitat: "forest",
    dateObserved: "2025-08-03T14:30:00Z",
    tags: ["predator", "flying"],
    behavior: "hovering near tree sap",
    classification: {
      kingdom: "Animalia",
      phylum: "Arthropoda",
      class: "Insecta",
      order: "Hymenoptera",
      family: "Vespidae",
      genus: "Vespa",
      species: "tropica",
    },
    observer: "Dr. Tony Robillard",
    keyTraits: "Dark body with orange bands, aggressive defense",
  }
];
