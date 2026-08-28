// Eén centrale lijst met merken. Wordt gebruikt op zowel de homepage als de Merken-pagina,
// zodat een merk maar op één plek toegevoegd of aangepast hoeft te worden.

export interface Brand {
  name: string;
  category: string;
  featured: boolean;
  description?: string;
  specialties?: string[];
}

export const brands: Brand[] = [
  {
    name: "McCormick",
    category: "Tractoren",
    featured: true,
    description: "Officieel dealer van McCormick tractoren - betrouwbare machines voor elke agrarische toepassing",
    specialties: ["Tractoren", "Onderdelen", "Service", "Garantie"],
  },
  {
    name: "Zetor",
    category: "Tractoren",
    featured: true,
    description: "Erkend dealer van Zetor tractoren - robuuste en betaalbare landbouwmachines",
    specialties: ["Tractoren", "Onderdelen", "Reparaties", "Onderhoud"],
  },
  {
    name: "Claas",
    category: "Hooibouw",
    featured: true,
    description: "Specialist in Claas hooibouwmachines - van maaimachines tot balenpers",
    specialties: ["Maaiers", "Schudders", "Balenpers", "Service"],
  },
  {
    name: "Amazone",
    category: "Grondbewerking",
    featured: true,
    description: "Dealer van Amazone machines voor grondbewerking en zaaien",
    specialties: ["Ploegen", "Cultivators", "Zaaimachines", "Onderhoud"],
  },
  { name: "Fella", category: "Hooibouw", featured: false },
  { name: "Saphir", category: "Machines", featured: false },
  { name: "Perfect", category: "Machines", featured: false },
  { name: "Hekamp", category: "Machines", featured: false },
  { name: "BVL", category: "Voermengwagens", featured: false },
  { name: "Peecon", category: "Machines", featured: false },
  { name: "Agromet", category: "Machines", featured: false },
  { name: "Thailift", category: "Heftrucks", featured: false },
  { name: "Thaler", category: "Mini-loaders", featured: false },
  { name: "Stiga", category: "Gazonmaaiers", featured: false },
  { name: "Farmtech", category: "Machines", featured: false },
];
