import punjabiThaliImg from "../assets/punjabi-thali.png";

export const MENU_CATEGORIES = [
  "North Indian Meals",
  "Thalis",
  "Main Course",
  "Breads",
  "Snacks",
  "Beverages",
];

export const MENU_ITEMS = [
  {
    id: 1,
    name: "Punjabi Special Thali",
    category: "Thalis",
    description: "A little bit of everything. A whole lot of happiness.",
    price: 199,
    rating: "4.8",
    isBestseller: true,
    prepTime: "15-20 mins",
    image: punjabiThaliImg,
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    category: "Main Course",
    description: "Soft paneer in a rich, buttery tomato gravy.",
    price: 179,
    rating: "4.9",
    isBestseller: false,
    prepTime: "15 mins",
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Dal Makhani",
    category: "Main Course",
    description: "Slow-cooked black lentils, finished with cream.",
    price: 149,
    rating: "4.7",
    isBestseller: false,
    prepTime: "15 mins",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    name: "Butter Naan",
    category: "Breads",
    description: "Fresh from the tandoor, brushed with butter.",
    price: 40,
    rating: "4.8",
    isBestseller: false,
    prepTime: "5-10 mins",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  },

  // --- Newly Added Day 13 Dishes ---
  {
    id: 5,
    name: "Amritsari Chole Kulche Thali",
    category: "Thalis",
    description:
      "Tangy Pindi Chole served with 2 butter-toasted Aloo Kulchas, pickled onions, and mint chutney.",
    price: 169,
    rating: "4.8",
    isBestseller: false,
    prepTime: "15-20 mins",
    image:
      "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Kadhai Paneer",
    category: "Main Course",
    description:
      "Cottage cheese and crisp bell peppers tossed with freshly pounded coriander and red chillies.",
    price: 185,
    rating: "4.7",
    isBestseller: false,
    prepTime: "15-20 mins",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    name: "Dhaba Dal Tadka",
    category: "Main Course",
    description:
      "Yellow lentils tempered with sizzling desi ghee, cumin, garlic, and Kashmiri red chillies.",
    price: 129,
    rating: "4.6",
    isBestseller: false,
    prepTime: "12-15 mins",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    name: "Garlic Naan",
    category: "Breads",
    description:
      "Tandoor-baked flatbread topped with minced garlic, fresh coriander, and pure ghee.",
    price: 55,
    rating: "4.8",
    isBestseller: false,
    prepTime: "5-10 mins",
    image:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    name: "Tandoori Laccha Paratha",
    category: "Breads",
    description:
      "Flaky, multi-layered whole wheat bread baked crisp in our clay tandoor.",
    price: 45,
    rating: "4.7",
    isBestseller: false,
    prepTime: "8-10 mins",
    image:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    name: "Rajma Chawal Bowl",
    category: "North Indian Meals",
    description:
      "Homestyle Jammu red kidney beans simmered in spiced gravy over steamed basmati rice.",
    price: 139,
    rating: "4.8",
    isBestseller: true,
    prepTime: "12-15 mins",
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    name: "Subz Dum Biryani",
    category: "North Indian Meals",
    description:
      "Fragrant basmati rice slow-cooked with marinated vegetables, saffron, mint, and raita.",
    price: 169,
    rating: "4.7",
    isBestseller: false,
    prepTime: "18-22 mins",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    name: "Punjabi Samosa Platter (2 Pcs)",
    category: "Snacks",
    description:
      "Crispy golden pastry stuffed with spiced potatoes and green peas, served with two chutneys.",
    price: 65,
    rating: "4.8",
    isBestseller: true,
    prepTime: "10-12 mins",
    image:
      "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    name: "Tandoori Paneer Tikka",
    category: "Snacks",
    description:
      "Char-grilled cottage cheese, onions, and capsicum marinated in hung curd and ajwain.",
    price: 165,
    rating: "4.9",
    isBestseller: false,
    prepTime: "15-18 mins",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    name: "Patiala Sweet Lassi",
    category: "Beverages",
    description:
      "Thick, hand-churned yogurt drink scented with cardamom and topped with fresh malai.",
    price: 75,
    rating: "4.9",
    isBestseller: true,
    prepTime: "5 mins",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    name: "Kulhad Masala Chai",
    category: "Beverages",
    description:
      "Strong Assam tea brewed with crushed ginger and cardamom, served hot in an earthy kulhad.",
    price: 45,
    rating: "4.8",
    isBestseller: false,
    prepTime: "5-7 mins",
    image:
      "https://images.unsplash.com/photo-1561336313-0bd5e0b27ec8?auto=format&fit=crop&w=600&q=80",
  },
];