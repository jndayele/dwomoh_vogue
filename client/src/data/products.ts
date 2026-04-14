export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  size: string;
  title: string;
  body: string;
  helpful: number;
  verified: boolean;
}

export interface QA {
  question: string;
  askedBy: string;
  answer: string;
  answeredBy: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  gender: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  badge?: string;
  image: string;
  hoverImage: string;
  colors: string[];
  sizes: number[];
  unavailableSizes: number[];
  widths: string[] | null;
  description: string;
  materials: string[];
  stock: "in_stock" | "low_stock" | "out_of_stock";
  stockCount: number | null;
  images: string[];
  reviewsList: Review[];
  qa: QA[];
}

const defaultReviews: Review[] = [
  { id: 1, name: "Abena K.", avatar: "A", rating: 5, date: "12 Jan 2025", size: "UK 8", title: "Absolutely love these!", body: "These are the most comfortable shoes I have ever worn. True to size.", helpful: 14, verified: true },
  { id: 2, name: "Kwame A.", avatar: "K", rating: 4, date: "8 Feb 2025", size: "UK 9", title: "Great quality, fast delivery", body: "Beautiful shoes. The leather quality is impressive for the price.", helpful: 9, verified: true },
  { id: 3, name: "Efua M.", avatar: "E", rating: 5, date: "3 Mar 2025", size: "UK 7", title: "Ghana made and proud", body: "Love that these are locally made. Will definitely buy again.", helpful: 22, verified: false },
  { id: 4, name: "Kofi B.", avatar: "K", rating: 3, date: "15 Mar 2025", size: "UK 10", title: "Good but runs slightly large", body: "Nice shoes but I would suggest sizing down half a size.", helpful: 7, verified: true },
  { id: 5, name: "Adwoa S.", avatar: "A", rating: 5, date: "2 Apr 2025", size: "UK 6", title: "Perfect for the office", body: "Wore these on my first day at a new job and got so many compliments.", helpful: 18, verified: true },
  { id: 6, name: "Yaw D.", avatar: "Y", rating: 4, date: "20 Apr 2025", size: "UK 8", title: "Solid everyday shoe", body: "Good for daily wear. The sole is very durable. Recommend.", helpful: 5, verified: false },
];

const defaultQA: QA[] = [
  { question: "Are these true to size or should I size up?", askedBy: "Emmanuel O.", answer: "These run true to size for most people. If you are between sizes, size up.", answeredBy: "Dwomoh Vogue Team", date: "10 Feb 2025" },
  { question: "Is the leather genuine or synthetic?", askedBy: "Maame A.", answer: "All our leather products use genuine cow leather sourced from Ghana.", answeredBy: "Dwomoh Vogue Team", date: "14 Mar 2025" },
  { question: "Can I return if they do not fit?", askedBy: "Fiifi K.", answer: "Yes, we accept returns within 30 days as long as shoes are unworn.", answeredBy: "Dwomoh Vogue Team", date: "5 Apr 2025" },
];

export const products: Product[] = [
  {
    id: 1, name: "Crosscross Slide", category: "Crosscross", gender: "Men", price: 280, rating: 4.8, reviews: 234, badge: "NEW",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    colors: ["Black", "Brown", "Tan"], sizes: [6, 7, 8, 9, 10, 11], unavailableSizes: [12, 13], widths: ["Narrow", "Regular", "Wide"],
    description: "The Crosscross Slide combines modern aesthetics with traditional Ghanaian craftsmanship. Perfect for casual outings and everyday comfort.",
    materials: ["Genuine Leather Upper", "Rubber Outsole", "Ghana-Sourced", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/cc1/600/600", "https://picsum.photos/seed/cc2/600/600", "https://picsum.photos/seed/cc3/600/600", "https://picsum.photos/seed/cc4/600/600", "https://picsum.photos/seed/cc5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 2, name: "Ghana Made Birken", category: "Birkens", gender: "Men", price: 196, originalPrice: 280, rating: 4.9, reviews: 189, badge: "SALE",
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop",
    colors: ["Brown", "Tan", "Beige"], sizes: [6, 7, 8, 9, 10, 11, 12], unavailableSizes: [13], widths: ["Regular", "Wide"],
    description: "Our signature Ghana Made Birken brings European comfort with African soul. Now on sale — grab yours before they sell out.",
    materials: ["Genuine Leather Upper", "Cork Footbed", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/gb1/600/600", "https://picsum.photos/seed/gb2/600/600", "https://picsum.photos/seed/gb3/600/600", "https://picsum.photos/seed/gb4/600/600", "https://picsum.photos/seed/gb5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 3, name: "Ahenema Classic", category: "Ahenema", gender: "Men", price: 240, rating: 4.7, reviews: 156, badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=400&fit=crop",
    colors: ["Gold", "Black", "Brown"], sizes: [7, 8, 9, 10, 11], unavailableSizes: [6, 12], widths: null,
    description: "The Ahenema Classic draws inspiration from royal Ashanti footwear. A statement piece that bridges heritage and modern style.",
    materials: ["Genuine Leather Upper", "Rubber Outsole", "Ghana-Sourced", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ac1/600/600", "https://picsum.photos/seed/ac2/600/600", "https://picsum.photos/seed/ac3/600/600", "https://picsum.photos/seed/ac4/600/600", "https://picsum.photos/seed/ac5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 4, name: "Easywear Loafer", category: "Loafers", gender: "Men", price: 320, rating: 4.6, reviews: 98, badge: "NEW",
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
    colors: ["Black", "Navy", "Brown"], sizes: [7, 8, 9, 10, 11, 12], unavailableSizes: [6], widths: ["Narrow", "Regular", "Wide"],
    description: "The Easywear Loafer offers effortless elegance. Slip on and go — perfect for the office or a night out in Accra.",
    materials: ["Genuine Leather Upper", "Leather Insole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/el1/600/600", "https://picsum.photos/seed/el2/600/600", "https://picsum.photos/seed/el3/600/600", "https://picsum.photos/seed/el4/600/600", "https://picsum.photos/seed/el5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 5, name: "Gold Heel Sandal", category: "Heels", gender: "Women", price: 350, rating: 4.8, reviews: 312, badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400&h=400&fit=crop",
    colors: ["Gold", "Black", "Red"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [9], widths: null,
    description: "Turn heads with the Gold Heel Sandal. A luxurious silhouette with a striking gold finish for unforgettable evenings.",
    materials: ["Metallic Leather Upper", "Leather Sole", "Padded Insole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/gh1/600/600", "https://picsum.photos/seed/gh2/600/600", "https://picsum.photos/seed/gh3/600/600", "https://picsum.photos/seed/gh4/600/600", "https://picsum.photos/seed/gh5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 6, name: "Kente Flat Sandal", category: "Flats", gender: "Women", price: 180, originalPrice: 240, rating: 4.5, reviews: 201, badge: "SALE",
    image: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1605733160314-4fc7dac4bb16?w=400&h=400&fit=crop",
    colors: ["Tan", "Beige", "Gold"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [], widths: null,
    description: "The Kente Flat Sandal blends vibrant Ghanaian kente patterns with contemporary flat design. Comfortable all-day wear.",
    materials: ["Woven Fabric Upper", "Rubber Outsole", "Ghana-Sourced", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/kf1/600/600", "https://picsum.photos/seed/kf2/600/600", "https://picsum.photos/seed/kf3/600/600", "https://picsum.photos/seed/kf4/600/600", "https://picsum.photos/seed/kf5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 7, name: "Accra Sneaker", category: "Sneakers", gender: "Women", price: 420, rating: 4.9, reviews: 445, badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&h=400&fit=crop",
    colors: ["White", "Black", "Gold"], sizes: [3, 4, 5, 6, 7, 8, 9], unavailableSizes: [], widths: ["Narrow", "Regular"],
    description: "The Accra Sneaker is our best-selling women's shoe. Premium materials, street-ready style, all-day comfort.",
    materials: ["Premium Leather Upper", "EVA Midsole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/as1/600/600", "https://picsum.photos/seed/as2/600/600", "https://picsum.photos/seed/as3/600/600", "https://picsum.photos/seed/as4/600/600", "https://picsum.photos/seed/as5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 8, name: "Mini Crosscross", category: "Crosscross", gender: "Kids", price: 150, rating: 4.7, reviews: 88, badge: "NEW",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop",
    colors: ["Black", "Brown"], sizes: [3, 4, 5, 6, 7], unavailableSizes: [], widths: null,
    description: "The Mini Crosscross brings our signature adult design to little feet. Durable, stylish, and kid-approved.",
    materials: ["Genuine Leather Upper", "Rubber Outsole", "Padded Insole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/mc1/600/600", "https://picsum.photos/seed/mc2/600/600", "https://picsum.photos/seed/mc3/600/600", "https://picsum.photos/seed/mc4/600/600", "https://picsum.photos/seed/mc5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 9, name: "Kids Ahenema", category: "Ahenema", gender: "Kids", price: 120, rating: 4.6, reviews: 67, badge: "NEW",
    image: "https://images.unsplash.com/photo-1571210862729-78a33e9911a7?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1580906853305-0fea3e2487c5?w=400&h=400&fit=crop",
    colors: ["Gold", "Brown"], sizes: [3, 4, 5, 6], unavailableSizes: [7], widths: null,
    description: "Introduce your little ones to Ghanaian heritage with the Kids Ahenema. Traditional style sized for growing feet.",
    materials: ["Genuine Leather Upper", "Rubber Outsole", "Ghana-Sourced", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ka1/600/600", "https://picsum.photos/seed/ka2/600/600", "https://picsum.photos/seed/ka3/600/600", "https://picsum.photos/seed/ka4/600/600", "https://picsum.photos/seed/ka5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 10, name: "Sport Slide Pro", category: "Sport", gender: "Men", price: 260, rating: 4.5, reviews: 143, badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop",
    colors: ["Black", "White", "Navy"], sizes: [7, 8, 9, 10, 11, 12], unavailableSizes: [], widths: ["Regular", "Wide"],
    description: "The Sport Slide Pro is built for athletes who want comfort off the field. Lightweight, cushioned, and built to last.",
    materials: ["Synthetic Upper", "EVA Cushion", "Rubber Outsole", "Performance Design"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/sp1/600/600", "https://picsum.photos/seed/sp2/600/600", "https://picsum.photos/seed/sp3/600/600", "https://picsum.photos/seed/sp4/600/600", "https://picsum.photos/seed/sp5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 11, name: "Ankara Mule", category: "Sandals", gender: "Women", price: 290, rating: 4.8, reviews: 178,
    image: "https://images.unsplash.com/photo-1596703263926-eb0762ee17e4?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1604001307862-2d953b875079?w=400&h=400&fit=crop",
    colors: ["Red", "Gold", "Black"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [], widths: null,
    description: "The Ankara Mule features bold African print fabric on a sleek mule silhouette. Effortlessly chic.",
    materials: ["Ankara Fabric Upper", "Leather Insole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/am1/600/600", "https://picsum.photos/seed/am2/600/600", "https://picsum.photos/seed/am3/600/600", "https://picsum.photos/seed/am4/600/600", "https://picsum.photos/seed/am5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 12, name: "Formal Derby", category: "Formal", gender: "Men", price: 480, rating: 4.4, reviews: 55, badge: "LOW STOCK",
    image: "https://images.unsplash.com/photo-1614252234498-1ab7b3827eb6?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=400&fit=crop",
    colors: ["Black", "Brown"], sizes: [7, 8, 9, 10, 11], unavailableSizes: [6, 12, 13], widths: ["Narrow", "Regular", "Wide"],
    description: "The Formal Derby is for gentlemen who demand excellence. Hand-polished leather, impeccable stitching, boardroom ready.",
    materials: ["Premium Leather Upper", "Leather Sole", "Ghana-Sourced", "Hand-Polished"],
    stock: "low_stock", stockCount: 3,
    images: ["https://picsum.photos/seed/fd1/600/600", "https://picsum.photos/seed/fd2/600/600", "https://picsum.photos/seed/fd3/600/600", "https://picsum.photos/seed/fd4/600/600", "https://picsum.photos/seed/fd5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  // New products 13-24
  {
    id: 13, name: "Leather Slide Pro", category: "Crosscross", gender: "Men", price: 310, rating: 4.6, reviews: 112, badge: "NEW",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1465453869711-7e174808ace9?w=400&h=400&fit=crop",
    colors: ["Black", "Brown", "Tan"], sizes: [7, 8, 9, 10, 11], unavailableSizes: [12], widths: ["Regular", "Wide"],
    description: "The Leather Slide Pro elevates casual footwear with premium full-grain leather. Built for comfort that lasts all day.",
    materials: ["Full-Grain Leather Upper", "Memory Foam Insole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/lsp1/600/600", "https://picsum.photos/seed/lsp2/600/600", "https://picsum.photos/seed/lsp3/600/600", "https://picsum.photos/seed/lsp4/600/600", "https://picsum.photos/seed/lsp5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 14, name: "Woven Mule", category: "Flats", gender: "Women", price: 275, rating: 4.7, reviews: 88,
    image: "https://images.unsplash.com/photo-1603808033587-930200248e44?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1581101767113-1677fc2beaa8?w=400&h=400&fit=crop",
    colors: ["Tan", "Beige", "Brown"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [], widths: null,
    description: "The Woven Mule showcases intricate hand-woven craftsmanship. A versatile shoe that transitions from day to evening effortlessly.",
    materials: ["Woven Leather Upper", "Leather Insole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/wm1/600/600", "https://picsum.photos/seed/wm2/600/600", "https://picsum.photos/seed/wm3/600/600", "https://picsum.photos/seed/wm4/600/600", "https://picsum.photos/seed/wm5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 15, name: "Canvas Sneaker Low", category: "Sneakers", gender: "Men", price: 220, rating: 4.5, reviews: 203, badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop",
    colors: ["White", "Black", "Navy"], sizes: [7, 8, 9, 10, 11, 12], unavailableSizes: [], widths: ["Regular"],
    description: "The Canvas Sneaker Low is a streetwear essential. Lightweight canvas construction meets durable rubber sole for everyday wear.",
    materials: ["Premium Canvas Upper", "Rubber Outsole", "Cotton Lining", "Vulcanized Construction"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/cs1/600/600", "https://picsum.photos/seed/cs2/600/600", "https://picsum.photos/seed/cs3/600/600", "https://picsum.photos/seed/cs4/600/600", "https://picsum.photos/seed/cs5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 16, name: "Platform Sandal", category: "Sandals", gender: "Women", price: 390, rating: 4.8, reviews: 156, badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1562273138-f46be4ebdf33?w=400&h=400&fit=crop",
    colors: ["Black", "Tan", "Gold"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [9], widths: null,
    description: "The Platform Sandal adds height without sacrificing comfort. A chunky sole with premium leather straps for a bold look.",
    materials: ["Genuine Leather Straps", "Cork Platform", "Rubber Outsole", "Padded Footbed"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ps1/600/600", "https://picsum.photos/seed/ps2/600/600", "https://picsum.photos/seed/ps3/600/600", "https://picsum.photos/seed/ps4/600/600", "https://picsum.photos/seed/ps5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 17, name: "Toddler Slide", category: "Crosscross", gender: "Kids", price: 110, rating: 4.9, reviews: 44, badge: "NEW",
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1571210862729-78a33e9911a7?w=400&h=400&fit=crop",
    colors: ["Brown", "Black"], sizes: [3, 4, 5], unavailableSizes: [], widths: null,
    description: "The Toddler Slide is designed for tiny adventurers. Easy on, easy off — with a non-slip sole for safe little steps.",
    materials: ["Soft Leather Upper", "Non-Slip Rubber Sole", "Padded Insole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ts1/600/600", "https://picsum.photos/seed/ts2/600/600", "https://picsum.photos/seed/ts3/600/600", "https://picsum.photos/seed/ts4/600/600", "https://picsum.photos/seed/ts5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 18, name: "Braided Flat", category: "Flats", gender: "Women", price: 165, originalPrice: 220, rating: 4.4, reviews: 91, badge: "SALE",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400&h=400&fit=crop",
    colors: ["Tan", "Brown", "Beige"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [], widths: null,
    description: "The Braided Flat features intricate leather braiding for a textured, artisanal look. Now 25% off for a limited time.",
    materials: ["Braided Leather Upper", "Leather Insole", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/bf1/600/600", "https://picsum.photos/seed/bf2/600/600", "https://picsum.photos/seed/bf3/600/600", "https://picsum.photos/seed/bf4/600/600", "https://picsum.photos/seed/bf5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 19, name: "Derby Brogue", category: "Formal", gender: "Men", price: 520, rating: 4.3, reviews: 38, badge: "LOW STOCK",
    image: "https://images.unsplash.com/photo-1614252234498-1ab7b3827eb6?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=400&h=400&fit=crop",
    colors: ["Black", "Brown"], sizes: [7, 8, 9, 10], unavailableSizes: [11, 12], widths: ["Narrow", "Regular", "Wide"],
    description: "The Derby Brogue is the pinnacle of Ghanaian formal shoemaking. Wingtip detailing and hand-burnished leather for distinguished gentlemen.",
    materials: ["Premium Leather Upper", "Leather Sole", "Hand-Burnished", "Goodyear Welted"],
    stock: "low_stock", stockCount: 2,
    images: ["https://picsum.photos/seed/db1/600/600", "https://picsum.photos/seed/db2/600/600", "https://picsum.photos/seed/db3/600/600", "https://picsum.photos/seed/db4/600/600", "https://picsum.photos/seed/db5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 20, name: "Ghanaian Print Heel", category: "Heels", gender: "Women", price: 430, rating: 4.9, reviews: 267, badge: "BEST SELLER",
    image: "https://images.unsplash.com/photo-1596703263926-eb0762ee17e4?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1604001307862-2d953b875079?w=400&h=400&fit=crop",
    colors: ["Gold", "Red", "Black"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [], widths: null,
    description: "Our best-selling Ghanaian Print Heel features stunning African prints on a sculpted heel. The ultimate statement shoe.",
    materials: ["Ankara Fabric Upper", "Leather Sole", "Padded Insole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/gph1/600/600", "https://picsum.photos/seed/gph2/600/600", "https://picsum.photos/seed/gph3/600/600", "https://picsum.photos/seed/gph4/600/600", "https://picsum.photos/seed/gph5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 21, name: "Kids Sneaker", category: "Sneakers", gender: "Kids", price: 145, rating: 4.7, reviews: 55, badge: "NEW",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop",
    colors: ["White", "Black", "Red"], sizes: [3, 4, 5, 6, 7], unavailableSizes: [], widths: null,
    description: "The Kids Sneaker is built for playground adventures. Durable, lightweight, and cool enough to impress their friends.",
    materials: ["Synthetic Upper", "EVA Midsole", "Rubber Outsole", "Velcro Closure"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ks1/600/600", "https://picsum.photos/seed/ks2/600/600", "https://picsum.photos/seed/ks3/600/600", "https://picsum.photos/seed/ks4/600/600", "https://picsum.photos/seed/ks5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 22, name: "Open-toe Birken", category: "Birkens", gender: "Men", price: 230, rating: 4.6, reviews: 180,
    image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=400&fit=crop",
    colors: ["Brown", "Tan", "Black"], sizes: [7, 8, 9, 10, 11], unavailableSizes: [12], widths: ["Regular", "Wide"],
    description: "The Open-toe Birken combines breathable open-toe design with our signature cork footbed. Perfect for Ghana's warm climate.",
    materials: ["Genuine Leather Upper", "Cork Footbed", "Rubber Outsole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/ob1/600/600", "https://picsum.photos/seed/ob2/600/600", "https://picsum.photos/seed/ob3/600/600", "https://picsum.photos/seed/ob4/600/600", "https://picsum.photos/seed/ob5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 23, name: "Satin Evening Heel", category: "Heels", gender: "Women", price: 495, rating: 4.8, reviews: 72,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1515347619252-60a4bf4fff4f?w=400&h=400&fit=crop",
    colors: ["Black", "Gold", "Red"], sizes: [3, 4, 5, 6, 7, 8], unavailableSizes: [9], widths: null,
    description: "The Satin Evening Heel is the ultimate occasion shoe. Lustrous satin finish with a sculpted heel for glamorous nights out.",
    materials: ["Satin Fabric Upper", "Leather Sole", "Cushioned Insole", "Handcrafted"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/seh1/600/600", "https://picsum.photos/seed/seh2/600/600", "https://picsum.photos/seed/seh3/600/600", "https://picsum.photos/seed/seh4/600/600", "https://picsum.photos/seed/seh5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
  {
    id: 24, name: "Sport Runner", category: "Sport", gender: "Men", price: 340, rating: 4.5, reviews: 134, badge: "TRENDING",
    image: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop",
    hoverImage: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=400&fit=crop",
    colors: ["Black", "White", "Red"], sizes: [7, 8, 9, 10, 11, 12], unavailableSizes: [], widths: ["Regular", "Wide"],
    description: "The Sport Runner is engineered for performance. Breathable mesh, responsive cushioning, and a grippy outsole for any terrain.",
    materials: ["Breathable Mesh Upper", "Responsive EVA Midsole", "Rubber Outsole", "Performance Design"],
    stock: "in_stock", stockCount: null,
    images: ["https://picsum.photos/seed/sr1/600/600", "https://picsum.photos/seed/sr2/600/600", "https://picsum.photos/seed/sr3/600/600", "https://picsum.photos/seed/sr4/600/600", "https://picsum.photos/seed/sr5/600/600"],
    reviewsList: defaultReviews, qa: defaultQA,
  },
];

export const categories = ["All", "Sneakers", "Sandals", "Loafers", "Birkens", "Ahenema", "Crosscross", "Heels", "Flats", "Formal", "Sport"];

export const filterCategories = ["Sneakers", "Sandals", "Loafers", "Birkens", "Ahenema", "Crosscross", "Heels", "Flats", "Formal", "Sport", "Kids"];

export const colorSwatches: Record<string, string> = {
  Black: "#111111",
  Brown: "#8B4513",
  Tan: "#D2B48C",
  White: "#F9F7F4",
  Gold: "#C9A84C",
  Red: "#C1440E",
  Navy: "#1E3A5F",
  Beige: "#F5DEB3",
};

export const dummyUser = {
  name: "Kofi Dwomoh",
  email: "kofi@dwomohvogue.com",
  points: 340,
  orders: 7,
  avatar: null,
};

export const VALID_CREDENTIALS = {
  email: "kofi@dwomohvogue.com",
  password: "Ghana2025",
};
