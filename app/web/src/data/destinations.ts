export interface Destination {
  slug: string;
  name: string;
  region: string;
  tag: string;
  description: string;
  image: string;
}

function unsplash(id: string, params = "w=1600&q=80&auto=format&fit=crop") {
  return `https://images.unsplash.com/photo-${id}?${params}`;
}

export const destinations: Destination[] = [
  {
    slug: "sigiriya",
    name: "Sigiriya",
    region: "Cultural Triangle",
    tag: "Ancient rock fortress",
    description:
      "Climb the 5th-century rock citadel rising 200 metres above the jungle, with frescoes and mirror walls along the way.",
    image: unsplash("1544644181-1484b3fdfc62"),
  },
  {
    slug: "ella",
    name: "Ella",
    region: "Hill Country",
    tag: "Nine Arch Bridge & hiking",
    description:
      "Ride the rails past tea estates to a hill town famous for its viaduct, Little Adam's Peak, and misty ridgelines.",
    image: unsplash("1506905925346-21bda4d32df4"),
  },
  {
    slug: "kandy",
    name: "Kandy",
    region: "Central Province",
    tag: "Temple of the Sacred Tooth",
    description:
      "The last royal capital of Sri Lanka, home to a lake-side temple that guards one of Buddhism's most venerated relics.",
    image: unsplash("1516426122078-c23e76319801"),
  },
  {
    slug: "nuwara-eliya",
    name: "Nuwara Eliya",
    region: "Hill Country",
    tag: "Tea country",
    description:
      "Cool highland air, rolling emerald tea estates, and colonial-era architecture earn this town its 'Little England' nickname.",
    image: unsplash("1493246507139-91e8fad9978e"),
  },
  {
    slug: "mirissa",
    name: "Mirissa",
    region: "South Coast",
    tag: "Whales & beaches",
    description:
      "A crescent bay for sunset surf sessions, with blue whale watching boats departing at dawn just offshore.",
    image: unsplash("1500530855697-b586d89ba3ee"),
  },
  {
    slug: "yala",
    name: "Yala National Park",
    region: "Southeast Coast",
    tag: "Leopards & elephants",
    description:
      "One of the world's highest leopard densities, alongside elephants, sloth bears, and crocodiles in open savannah.",
    image: unsplash("1544735716-392fe2489ffa"),
  },
  {
    slug: "galle",
    name: "Galle Fort",
    region: "South Coast",
    tag: "Colonial ramparts",
    description:
      "A UNESCO-listed Dutch fort of coral-stone streets, boutique cafes, and ocean views along the old rampart walls.",
    image: unsplash("1524413840807-0c3cb6fa808d"),
  },
  {
    slug: "trincomalee",
    name: "Trincomalee",
    region: "East Coast",
    tag: "Natural harbour & reefs",
    description:
      "One of the world's finest natural harbours, with quiet beaches, snorkelling reefs, and hot springs nearby.",
    image: unsplash("1469474968028-56623f02e42e"),
  },
];

export const heroImage = unsplash("1566073771259-6a8506099945");
export const aboutImages = {
  story: unsplash("1552465011-b4e21bf6e79a"),
  culture: unsplash("1573790387438-4da905039392"),
};
export const howItWorksImages = {
  planning: unsplash("1552733407-5d5c46c3bb3b"),
  live: unsplash("1553913861-c0fddf2619ee"),
};
export const ctaImage = unsplash("1500375592092-40eb2168fd21");
export const authImage = unsplash("1528181304800-259b08848526");
export const tickerImages = [
  unsplash("1477587458883-47145ed94245"),
  unsplash("1501594907352-04cda38ebc29"),
  unsplash("1470770841072-f978cf4d019e"),
  unsplash("1547471080-7cc2caa01a7e"),
  unsplash("1590523277543-a94d2e4eb00b"),
  unsplash("1611273426858-450d8e3c9fce"),
];
