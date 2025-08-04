export interface InsectObservation {
  id: string;
  species: string;
  genus: string;
  imageUrl: string;
  location: {
    region: string;
    latitude: number;
    longitude: number;
  };
  habitat: string;
  dateObserved: string;
  tags: string[];
  behavior: string;

  // NEW FIELDS
  classification: {
    kingdom: string;
    phylum: string;
    class: string;
    order: string;
    family: string;
    genus: string;
    species: string;
  };
  observer?: string;
  keyTraits?: string;
  createdAt?: string;
}
