import { FaWater, FaSun, FaTree, FaMountain } from "react-icons/fa";
import { IoPersonSharp } from "react-icons/io5";

//C:\Users\Suraj\Desktop\hyperlink\HyperLink-Project\travelling_app\frontend\src\assets\images

// section-5
const countries = [
  "India",
  "Brazil",
  "Canada",
  "Japan",
  "Germany",
  "South Africa",
  "Australia",
];

const travelSpots = [
  {
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    country: "Maldives",
    title: "Tropical Paradise",
    description:
      "Crystal-clear waters, coral reefs, and luxurious island resorts await you.",
  },
  {
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
    country: "Japan",
    title: "Land of the Rising Sun",
    description:
      "Experience the blend of ancient traditions and cutting-edge technology in Tokyo and Kyoto.",
  },
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    country: "France",
    title: "Romance in Paris",
    description:
      "Visit the Eiffel Tower, stroll along the Seine, and indulge in French cuisine.",
  },
  {
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
    country: "Australia",
    title: "Outback Adventure",
    description:
      "Explore stunning beaches, unique wildlife, and the vibrant city life of Sydney.",
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    country: "India",
    title: "Colors of Culture",
    description:
      "Dive into diverse traditions, historic temples, and the majestic Taj Mahal.",
  },
  {
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090",
    country: "Italy",
    title: "Taste of Italy",
    description:
      "Enjoy authentic pizza, art-filled cities, and the charm of the Italian countryside.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    country: "Brazil",
    title: "Carnival Spirit",
    description:
      "Feel the rhythm of samba, golden beaches, and the iconic Christ the Redeemer.",
  },
  {
    image: "https://images.unsplash.com/photo-1499615767948-e6a89ef6060f",
    country: "Canada",
    title: "Nature’s Playground",
    description:
      "Discover mountains, lakes, and the northern lights across Canada’s vast wilderness.",
  },
  {
    image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
    country: "Egypt",
    title: "Mystery of the Pyramids",
    description:
      "Explore ancient wonders, the Nile River, and desert landscapes filled with history.",
  },
  {
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
    country: "South Africa",
    title: "Safari Dream",
    description:
      "Experience wildlife safaris, mountain views, and the culture of Cape Town.",
  },
];

const accordionItems = [
  {
    id: 1,
    heading: "Accordion Item #1",
    body: `This is the first item's accordion body. It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion-body, though the transition does limit overflow.`,
  },
  {
    id: 2,
    heading: "Accordion Item #2",
    body: `This is the second item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion-body, though the transition does limit overflow.`,
  },
  {
    id: 3,
    heading: "Accordion Item #3",
    body: `This is the third item's accordion body. It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It's also worth noting that just about any HTML can go within the accordion-body, though the transition does limit overflow.`,
  },
];

// section-3

const cards = [
  {
    title: "Beautiful Nature Escape",
    text: "Experience the calming vibes of lush greenery",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dynamic Slide Showcase",
    text: "Welcome to a smooth and dynamic slide carousel",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Multiple Slide Compatibility",
    text: "Easily works with multiple slides and supports flexible layouts.",
    img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Grouped Card Layout",
    text: "Cards grouped together deliver a more organized browsing experience.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dynamic Bootstrap Carousel",
    text: "A fully dynamic carousel powered by Bootstrap. Easy to control.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Extendable Components",
    text: "Highly modular, extendable, and customizable.",
    img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "React Compatibility",
    text: "Perfectly compatible with React components.",
    img: "https://images.unsplash.com/photo-1536895058696-4f5e5373b847?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Two Cards per Slide",
    text: "Each slide dynamically displays two cards.",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Touch & Swipe Support",
    text: "Swipe gestures supported for mobile users.",
    img: "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Touch-Friendly Controls",
    text: "Easy-to-use carousel controls designed for both desktop and mobile.",
    img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Dynamic Data Grouping",
    text: "Group, shuffle, randomize, and dynamically update cards.",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Production Ready",
    text: "Optimized, lightweight, responsive, and ready to use.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
];

const images = [
  {
    src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    alt: "Image 1",
    place: "Paris",
  },
  {
    src: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=800&q=80",
    alt: "Image 2",
    place: "London",
  },
  {
    src: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=800&q=80",
    alt: "Image 3",
    place: "New York",
  },
  {
    src: "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=800&q=80",
    alt: "Image 4",
    place: "Tokyo",
  },
  {
    src: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
    alt: "Image 5",
    place: "Sydney",
  },
  {
    src: "https://images.unsplash.com/photo-1506089676908-3592f7389d4d?auto=format&fit=crop&w=800&q=80",
    alt: "Image 6",
    place: "Rome",
  },
];

const DynamicGrid = (img) => {
  // Split the array into chunks of 3 for each row
  const rows = [];
  for (let i = 0; i < img.length; i += 3) {
    rows.push(img.slice(i, i + 3));
  }
  return rows;
};

// section-7
const cards_7 = [
  {
    title: "Beach & Waves",
    text: "Cards grouped together deliver a more organized browsing experience.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    icon: <FaWater size={30} color="#0dcaf0" />, // ocean/water icon 🌊
  },
  {
    title: "Sunset Horizon",
    text: "A fully dynamic carousel powered by Bootstrap. Easy to control.",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
    icon: <FaSun size={30} color="#ffc107" />, // sun icon ☀️
  },
  {
    title: "Forest Growth",
    text: "Highly modular, extendable, and customizable.",
    img: "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=800&q=80",
    icon: <FaTree size={30} color="#198754" />, // tree/forest icon 🌲
  },
  {
    title: "Mountain View",
    text: "Perfectly compatible with React components.",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    icon: <FaMountain size={30} color="#6f42c1" />, // mountain icon 🏔️
  },
];

// section-8
const travelSpots2 = [
  {
    image: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2",
    type: "Itinerary",
    title: "Cruise on the Marne to Rhône Canal",
    country: "France",
    region: "Alsace",
    departure: "Saverne",
    arrival: "Saint-Léger-sur-Dheune",
    tripType: "Round trip",
    duration: "1 week",
    price: "From €670",
  },
  {
    image: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
    type: "Itinerary",
    title: "Journey Through Traditional Japan",
    country: "Japan",
    region: "Tokyo / Kyoto",
    departure: "Tokyo",
    arrival: "Kyoto",
    tripType: "Round trip",
    duration: "10 days",
    price: "From €1200",
  },
  {
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    type: "Itinerary",
    title: "Romantic Cruise in Paris",
    country: "France",
    region: "Île-de-France",
    departure: "Paris",
    arrival: "Paris",
    tripType: "Round trip",
    duration: "3 days",
    price: "From €450",
  },
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    type: "Itinerary",
    title: "Australian Outback Adventure",
    country: "Australia",
    region: "New South Wales",
    departure: "Sydney",
    arrival: "Sydney",
    tripType: "Round trip",
    duration: "1 week",
    price: "From €900",
  },
  {
    image: "https://images.unsplash.com/photo-1534081333815-ae5019106622",
    type: "Itinerary",
    title: "Cultural Discovery of India",
    country: "India",
    region: "New Delhi",
    departure: "New Delhi",
    arrival: "Agra",
    tripType: "Round trip",
    duration: "7 days",
    price: "From €500",
  },
  //   {
  //     image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  //     type: "Itinerary",
  //     name: "Croisière sur le canal de la Marne au Rhône",
  //     country: "France",
  //     region: "Alsace",
  //     departure: "Saverne",
  //     arrival: "Saint-Léger-sur-Dheune",
  //     tripType: "Round trip",
  //     duration: "1 week",
  //     price: "À partir de 670€"
  //   }
  {
    image: "https://images.unsplash.com/photo-1526139499429-a198028b1005",
    type: "Itinerary",
    title: "Classic Italy Experience",
    country: "Italy",
    region: "Rome / Florence",
    departure: "Rome",
    arrival: "Florence",
    tripType: "Round trip",
    duration: "5 days",
    price: "From €800",
  },
];

// section-9
const mock9 = [
  {
    title: "Sunset Beach Escape",
    description:
      "A peaceful coastal destination known for golden sands, calm waters, and unforgettable sunsets.",
    location: "Maldives",
  },
  {
    title: "Mountain Adventure Trail",
    description:
      "A rugged mountain region perfect for hiking, nature photography, and outdoor exploration.",
    location: "Switzerland",
  },
  {
    title: "Historic City Walk",
    description:
      "A charming old-town filled with ancient streets, museums, and rich cultural heritage.",
    location: "Prague, Czech Republic",
  },
  {
    title: "Tropical Rainforest Expedition",
    description:
      "A lush green forest packed with wildlife, waterfalls, and thrilling eco-tours.",
    location: "Costa Rica",
  },
  {
    title: "Desert Stargazing Camp",
    description:
      "A quiet desert retreat offering crystal-clear night skies and luxurious camping experiences.",
    location: "Sahara Desert, Morocco",
  },
  {
    title: "Island Food & Culture Tour",
    description:
      "A vibrant island known for its street food, cultural festivals, and beautiful beaches.",
    location: "Phuket, Thailand",
  },
];

// section-10
const countries10 = [
  "India",
  "Brazil",
  "Canada",
  "Japan",
  "Toutes croisieres",
  "Toutes croisieres",
];

const cruiseSpot10 = [
  {
    category: "Comfort",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    title: "Pénichette Comfort 4/6 pers.",
    cabins: "4 cabins",
    bathrooms: "3 bathrooms",
    ac: "Air conditioning",
    price: "From €990",
    cta: "Discover the boat",
  },
  {
    category: "Premium +",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1400&q=80",
    title: "Cruiser Premium + 6/8 pers.",
    cabins: "4 cabins",
    bathrooms: "3 bathrooms",
    ac: "Air conditioning",
    price: "From €990",
    cta: "Discover the boat",
  },
  {
    category: "Premium +",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80",
    title: "Premium Yacht 8/10 pers.",
    cabins: "4 cabins",
    bathrooms: "3 bathrooms",
    ac: "Air conditioning",
    price: "From €1290",
    cta: "Discover the boat",
  },
  {
    category: "Classic",
    image:
      "https://images.unsplash.com/photo-1505732622767-3cb2f86b7a02?auto=format&fit=crop&w=1400&q=80",
    title: "Pénichette Classic 2/4 pers.",
    cabins: "2 cabins",
    bathrooms: "1 bathroom",
    ac: "No air conditioning",
    price: "From €690",
    cta: "Discover the boat",
  },
  {
    category: "Comfort",
    image:
      "https://images.unsplash.com/photo-1526657782461-9fe13402a841?auto=format&fit=crop&w=1400&q=80",
    title: "Pénichette Comfort 6/8 pers.",
    cabins: "4 cabins",
    bathrooms: "2 bathrooms",
    ac: "Air conditioning",
    price: "From €1050",
    cta: "Discover the boat",
  },
  {
    category: "Premium",
    image:
      "https://images.unsplash.com/photo-1508182311256-e3f7d5e1213a?auto=format&fit=crop&w=1400&q=80",
    title: "Cruiser Premium 4/6 pers.",
    cabins: "3 cabins",
    bathrooms: "2 bathrooms",
    ac: "Air conditioning",
    price: "From €870",
    cta: "Discover the boat",
  },
];

// section-11
const mocks11 = [
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    icon: IoPersonSharp,
    name: "River Cruise Experience",
    date: "2025-01-15",
    description:
      "A serene journey through the historic waterways with guided tours.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    icon: IoPersonSharp,
    name: "Luxury Sea Voyage",
    date: "2025-02-10",
    description: "Experience world-class luxury and breathtaking ocean views.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80",
    icon: IoPersonSharp,
    name: "City Exploration Tour",
    date: "2025-03-05",
    description:
      "Discover hidden gems around the city with professional guides.",
  },
];

export {
  countries,
  travelSpots,
  accordionItems,
  cards,
  images,
  DynamicGrid,
  cards_7,
  travelSpots2,
  mock9,
  countries10,
  cruiseSpot10,
  mocks11,
};
