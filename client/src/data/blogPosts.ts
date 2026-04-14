export interface BlogPost {
  slug: string;
  title: string;
  tag: string;
  date: string;
  excerpt: string;
  image: string;
  body: string[];
  pullQuote?: string;
  shopProducts: number[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-style-crosscross-slides",
    title: "How to Style Crosscross Slides for Every Occasion",
    tag: "Style",
    date: "14 Jun 2025",
    excerpt: "From beach days to casual Fridays, the Crosscross Slide is Ghana's most versatile footwear. Here's how to wear them everywhere.",
    image: "https://picsum.photos/seed/crosscross/1200/600",
    body: [
      "The Crosscross Slide has become a staple in Ghanaian wardrobes, and for good reason. Its minimalist design and premium craftsmanship make it the perfect companion for virtually any occasion.",
      "For a casual day out, pair your Crosscross Slides with tailored shorts and a linen shirt. The relaxed silhouette complements the effortless vibe of the slides while keeping you looking put-together.",
      "Heading to a beach gathering? The Crosscross Slide transitions seamlessly from sand to boardwalk. Its durable sole provides excellent grip, while the crossover strap keeps your foot secure during movement.",
      "For a more elevated look, try pairing them with chinos and a polo. The leather finish of the Crosscross adds a touch of sophistication that bridges the gap between casual and smart-casual.",
      "Don't forget about colour coordination. Our Crosscross Slides come in Black, Brown, and Tan — each lending itself to different outfit palettes. Black works with everything, Brown pairs beautifully with earth tones, and Tan is your go-to for lighter, summer-ready outfits.",
    ],
    pullQuote: "The Crosscross Slide bridges the gap between casual comfort and effortless style.",
    shopProducts: [1, 2, 3],
  },
  {
    slug: "ghana-made-footwear-craftsmanship",
    title: "The Craftsmanship Behind Ghana Made Birkens",
    tag: "Culture",
    date: "2 Jun 2025",
    excerpt: "Step inside our Accra workshop and meet the artisans behind Dwomoh Vogue's signature Ghana Made Birkens.",
    image: "https://picsum.photos/seed/craftsmanship/1200/600",
    body: [
      "At the heart of every pair of Ghana Made Birkens is a story of craftsmanship that spans generations. Our workshop in Accra is where tradition meets modern design.",
      "Master cobbler Kofi Acheampong leads a team of skilled artisans, each with years of experience in leather working. Every pair begins with hand-selected leather from local tanneries that share our commitment to quality.",
      "The cutting process is done entirely by hand. Each piece of leather is carefully examined for imperfections before being cut to precise patterns that have been refined over years of production.",
      "Stitching is where the magic happens. Our artisans use a combination of traditional hand-stitching techniques and modern reinforcement methods to ensure every pair can withstand years of wear.",
      "The final step is quality control. Every pair is inspected by Kofi personally before it leaves the workshop. This attention to detail is what sets Dwomoh Vogue apart.",
    ],
    pullQuote: "Every stitch tells a story of Ghanaian heritage and modern innovation.",
    shopProducts: [4, 5, 6],
  },
  {
    slug: "new-arrivals-summer-2025",
    title: "New Arrivals: Summer 2025 Drop",
    tag: "New Drops",
    date: "20 May 2025",
    excerpt: "Our biggest drop of the year is here. 12 new styles across Men, Women, and Kids collections.",
    image: "https://picsum.photos/seed/summer2025/1200/600",
    body: [
      "The Summer 2025 collection represents our most ambitious drop to date. With 12 new styles spanning all categories, there's something for every member of the family.",
      "For men, we're introducing three new colourways of the popular Easywear loafer, along with a completely redesigned Ahenema sandal that pays homage to traditional Ghanaian royalty.",
      "The women's collection features our first-ever heeled sandal, combining the comfort Dwomoh Vogue is known for with an elegant 2-inch block heel perfect for evening occasions.",
      "We haven't forgotten the little ones. Our Kids' range expands with playful new colours and designs that are durable enough to keep up with even the most active children.",
      "Every piece in the Summer 2025 collection is made right here in Accra, using the same premium materials and artisan techniques that define Dwomoh Vogue.",
    ],
    pullQuote: "Summer 2025 is our most ambitious collection yet — 12 new styles, all made in Accra.",
    shopProducts: [1, 3, 5],
  },
  {
    slug: "shoe-care-guide-leather",
    title: "The Complete Leather Shoe Care Guide",
    tag: "Care Guide",
    date: "10 May 2025",
    excerpt: "Leather shoes last a lifetime with the right care. Our in-house cobbler shares tips for keeping your Dwomoh Vogue shoes looking fresh.",
    image: "https://picsum.photos/seed/shoecare/1200/600",
    body: [
      "Investing in quality leather shoes is just the first step. Proper care ensures they look great and last for years. Here's our comprehensive guide to leather shoe care.",
      "Step one: Clean regularly. Use a soft brush to remove surface dirt after each wear. For deeper cleaning, dampen a cloth with lukewarm water and gently wipe the leather surface.",
      "Step two: Condition the leather. Apply a quality leather conditioner every 2-3 weeks, or whenever the leather feels dry. This prevents cracking and keeps the material supple.",
      "Step three: Protect from moisture. Apply a waterproofing spray before wearing your shoes in wet conditions. If they do get wet, stuff them with newspaper and let them dry naturally — never use direct heat.",
      "Step four: Store properly. Use shoe trees to maintain shape when not wearing them. Store in a cool, dry place away from direct sunlight. The dust bags included with your Dwomoh Vogue purchase are perfect for this.",
    ],
    pullQuote: "The secret to shoes that last a lifetime? Consistent care and quality materials.",
    shopProducts: [2, 4, 6],
  },
  {
    slug: "ahenema-history-ghana",
    title: "Ahenema: The Royal Sandal of Ghana",
    tag: "Culture",
    date: "1 May 2025",
    excerpt: "The Ahenema sandal has been worn by Ghanaian royalty for centuries. We explore its history and how Dwomoh Vogue is keeping the tradition alive.",
    image: "https://picsum.photos/seed/ahenema/1200/600",
    body: [
      "The Ahenema is more than a sandal — it's a symbol of Ghanaian identity and royal heritage. For centuries, these distinctive sandals have been worn by chiefs and royalty across Ghana.",
      "Traditionally, the Ahenema was crafted from locally tanned leather and adorned with gold ornaments. Different designs indicated the wearer's rank and status within the community.",
      "At Dwomoh Vogue, we've taken this rich tradition and reimagined it for the modern wearer. Our Ahenema collection maintains the distinctive sole shape and cross-strap design while incorporating contemporary materials and comfort technologies.",
      "The process of creating a modern Ahenema begins with studying historical designs from museums and cultural archives across Ghana. Our design team works closely with cultural consultants to ensure every detail respects the sandal's heritage.",
      "When you wear a pair of Dwomoh Vogue Ahenema sandals, you're not just wearing shoes — you're carrying forward centuries of Ghanaian craftsmanship and cultural pride.",
    ],
    pullQuote: "The Ahenema is more than footwear — it's centuries of Ghanaian heritage on your feet.",
    shopProducts: [3, 5, 1],
  },
];

export const blogTags = ["All", "Style", "Culture", "New Drops", "Care Guide"];
