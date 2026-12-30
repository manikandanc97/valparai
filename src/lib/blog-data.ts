export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: {
    type: "paragraph" | "heading" | "image" | "quote";
    text?: string;
    src?: string;
    alt?: string;
  }[];
  image: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  featured: boolean;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Top 10 Tourist Places in Valparai (Hidden Gems & Must-Visit Spots)",
    slug: "top-10-tourist-places-in-valparai",
    excerpt:
      "Explore the best tourist places in Valparai including waterfalls, viewpoints, dams, and hidden gems surrounded by misty hills and tea estates.",
    content: [
      {
        type: "paragraph",
        text: "Nestled in the heart of the Western Ghats, Valparai is a paradise of misty hills, tea estates, waterfalls, and untouched nature. Whether you’re a weekend traveler or a nature lover, Valparai offers a peaceful escape filled with scenic beauty and hidden gems waiting to be explored.",
      },

      { type: "heading", text: "1. Aliyar Dam" },

      {
        type: "paragraph",
        text: "Located at the foothills of Valparai, Aliyar Dam is the perfect starting point for your hill station journey. Surrounded by mountains and calm waters, the place offers breathtaking views and a peaceful atmosphere.",
      },

      {
        type: "quote",
        text: "Why visit: Stunning reservoir views and peaceful vibes, ideal for photos and quick travel breaks.",
      },

      { type: "heading", text: "2. Monkey Falls" },

      {
        type: "paragraph",
        text: "Monkey Falls is one of the most popular waterfalls near Valparai. Easily accessible from the roadside, this refreshing waterfall attracts travelers looking for a quick dip and relaxing stop.",
      },

      {
        type: "paragraph",
        text: "Tip: Be cautious of monkeys around the area while enjoying the waterfall experience.",
      },

      { type: "heading", text: "3. Hornbill Viewpoint" },

      {
        type: "paragraph",
        text: "Surrounded by dense forest, Hornbill Viewpoint is known for its peaceful atmosphere and birdwatching opportunities. Nature lovers often visit early in the morning to spot hornbills and enjoy the fresh mountain air.",
      },

      {
        type: "quote",
        text: "Best time to visit: Early morning for bird sightings and misty forest views.",
      },

      { type: "heading", text: "4. Thalanar Viewpoint" },

      {
        type: "paragraph",
        text: "Thalanar Viewpoint is a lesser-known gem in Valparai offering panoramic valley views, cool breeze, and raw natural beauty away from the tourist crowds.",
      },

      {
        type: "paragraph",
        text: "Perfect for relaxing moments, scenic photography, and peaceful travel experiences.",
      },

      { type: "heading", text: "5. Koolangal River" },

      {
        type: "paragraph",
        text: "Koolangal River is a hidden paradise featuring crystal-clear flowing water surrounded by lush greenery. It’s an ideal destination for travelers looking for calm and offbeat locations.",
      },

      {
        type: "quote",
        text: "Why visit: Peaceful nature vibes and a perfect spot for slow travel moments.",
      },

      { type: "heading", text: "6. Sholayar Dam" },

      {
        type: "paragraph",
        text: "Sholayar Dam, one of the largest dams in Asia, offers mesmerizing views of vast water bodies surrounded by hills and forests. The scenic drive to the dam itself is an unforgettable experience.",
      },

      {
        type: "paragraph",
        text: "Best time to visit is after the monsoon season when the reservoir is full and the surroundings turn vibrant green.",
      },

      { type: "heading", text: "7. Chinnakallar Falls" },

      {
        type: "paragraph",
        text: "Located in one of the wettest regions of South India, Chinnakallar Falls feels like stepping into a rainforest. Misty weather, continuous drizzle, and dense forest surroundings make this place magical.",
      },

      {
        type: "quote",
        text: "Best for: Monsoon lovers and travelers who enjoy cool rainforest vibes.",
      },

      { type: "heading", text: "8. Nallamudi Viewpoint" },

      {
        type: "paragraph",
        text: "Nallamudi Viewpoint is one of the most iconic tourist spots in Valparai, offering breathtaking panoramic views of tea estates, valleys, and mountains stretching endlessly into the horizon.",
      },

      {
        type: "paragraph",
        text: "It’s one of the best places in Valparai for photography, sunrise views, and peaceful sunset moments.",
      },

      { type: "heading", text: "9. Karumalai Church and Falls" },

      {
        type: "paragraph",
        text: "Karumalai Church is a serene and beautiful church located amidst tea estates. Nearby hidden waterfalls and scenic surroundings make this place a unique spiritual and natural destination.",
      },

      {
        type: "paragraph",
        text: "Note: Entry permissions may be required depending on estate regulations.",
      },

      { type: "heading", text: "10. Balaji Temple (Karumalai)" },

      {
        type: "paragraph",
        text: "Balaji Temple is a beautifully maintained temple situated inside a private estate area. Known for its cleanliness and peaceful atmosphere, the temple offers a calm spiritual experience surrounded by nature.",
      },

      {
        type: "quote",
        text: "Tip: Follow all entry guidelines and estate rules while visiting.",
      },

      { type: "heading", text: "Final Thoughts" },

      {
        type: "paragraph",
        text: "Valparai is not just about tourist destinations, it’s about the entire journey through misty roads, endless tea estates, waterfalls, and peaceful silence. Every location in Valparai offers a unique experience that creates unforgettable travel memories.",
      },

      { type: "heading", text: "Plan Your Trip with Valparai Wanderer" },

      {
        type: "paragraph",
        text: "Make your Valparai trip smooth and memorable with local travel experts offering guided tours, private vehicles, comfortable stays, and the best scenic photo Spots Covered across the hills.",
      },

      {
        type: "quote",
        text: "Book your Valparai trip now and explore the hidden gems of the Western Ghats.",
      },
    ],

    image:
      "https://res.cloudinary.com/dvtpfyaf6/image/upload/v1778143150/Top_10_Tourist_Places_in_Valparai_mekpwe.png",
    date: "May 7, 2026",
    readTime: "6 min read",
    category: "Travel Guide",
    author: "Valparai Wanderer",
    featured: true,
  },
  {
    id: 2,
    title: "2 Days in Valparai: The Perfect Weekend Itinerary",
    slug: "2-days-in-valparai-itinerary",
    excerpt: "A simple 2-day Valparai itinerary with Pollachi pickup: Aliyar Dam, Monkey Falls, Thalanar Viewpoint, tea estates, Koolangal River and more, with package price.",
    content: [
      { type: "paragraph", text: "Two days is the sweet spot for Valparai. You get the famous 40 hairpin bends, waterfalls, tea estates and viewpoints without rushing — and you are back in Pollachi or Coimbatore by Sunday evening. Here is the route our local team runs most weekends." },
      { type: "heading", text: "Day 1: Pollachi to Valparai via the hairpin bends" },
      { type: "paragraph", text: "Start with pickup at Pollachi in the morning. The first stops are at the foothills: Aliyar Dam for reservoir views, then Monkey Falls for a refreshing break. Keep an eye on your snacks — the monkeys here are famous for a reason." },
      { type: "paragraph", text: "Then the real journey begins: 40 hairpin bends climbing through forest and tea estates. We stop at Loam's View Point and Thalanar Viewpoint for panoramic valley views and photos. By afternoon you reach Valparai town, check in to your stay and relax in the cool hill air." },
      { type: "heading", text: "Day 2: Tea estates, river and waterfalls" },
      { type: "paragraph", text: "After breakfast, explore the tea estate roads and viewpoints around Valparai, visit Koolangal River for its clear flowing water, and Balaji Temple inside the estate area. Depending on weather and road conditions, Sholayar Dam or Chinnakallar Falls can be added." },
      { type: "paragraph", text: "By late afternoon we drive back down to Pollachi for drop. If you need Coimbatore pickup and drop instead, it is available for ₹3,000 extra." },
      { type: "heading", text: "What does it cost?" },
      { type: "paragraph", text: "Our 2 Days Valparai Scenic Escape is ₹2,500 per person for a group of 4, including stay, private vehicle, Pollachi pickup and drop, driver bata, toll and parking. Per-person price changes with group size — bigger groups pay less per person." },
      { type: "paragraph", text: "Optional add-ons: food at ₹400 per person per day (1 breakfast and 1 dinner) and entry tickets for all tourist places at ₹350 per person." },
      { type: "quote", text: "Tip: Start early on Day 1. Morning light on the hairpin bends and viewpoints is the best for photos, and you beat the weekend crowd at Monkey Falls." },
      { type: "heading", text: "Plan your weekend" },
      { type: "paragraph", text: "Message us on WhatsApp at 79041 99605 with your dates and group size. We will confirm the route, stay, total price and pickup point before you book." },
    ],
    image: "https://res.cloudinary.com/dvtpfyaf6/image/upload/v1778143150/Top_10_Tourist_Places_in_Valparai_mekpwe.png",
    date: "December 30, 2026",
    readTime: "5 min read",
    category: "Itinerary",
    author: "Valparai Wanderer",
    featured: false,
  },
  {
    id: 3,
    title: "Best Time to Visit Valparai: Month-by-Month Guide",
    slug: "best-time-to-visit-valparai",
    excerpt: "When is the best time to visit Valparai? Weather, monsoon, waterfalls, mist and crowd tips for every season, from a local Valparai tour team.",
    content: [
      { type: "paragraph", text: "Valparai is a year-round hill station, but each season gives a different trip. Misty mornings, full waterfalls, clear viewpoints or quiet roads — here is how to pick your dates." },
      { type: "heading", text: "October to February: Best overall" },
      { type: "paragraph", text: "Cool weather, green tea estates after the monsoon, and waterfalls still flowing. This is the most popular season, especially December weekends and holidays, so book your stay and vehicle early." },
      { type: "heading", text: "March to May: Summer escape" },
      { type: "paragraph", text: "When the plains are hot, Valparai stays pleasant. Viewpoints are clearer, roads are dry and sightseeing is easy. A great time for families and senior citizens who want a relaxed pace." },
      { type: "heading", text: "June to September: Monsoon magic" },
      { type: "paragraph", text: "Valparai gets heavy rain, and places like Chinnakallar are among the wettest in South India. Waterfalls are at their best and the hills turn deep green, but expect mist, drizzle and possible route changes due to road or checkpost conditions." },
      { type: "quote", text: "Our honest advice: if you love rain and waterfalls, come in monsoon. If you want clear views and easy travel, pick October to February." },
      { type: "heading", text: "Weekday vs weekend" },
      { type: "paragraph", text: "Weekends fill fast at Monkey Falls and popular viewpoints. If your dates are flexible, a weekday trip is quieter, and stays are easier to get." },
      { type: "heading", text: "Plan with a local team" },
      { type: "paragraph", text: "We run 1-day to 4-day Valparai packages from Pollachi, with Coimbatore pickup and drop available for ₹3,000 extra. WhatsApp 79041 99605 with your dates and we will suggest the best route for that season." },
    ],
    image: "https://res.cloudinary.com/dvtpfyaf6/image/upload/v1778143150/Top_10_Tourist_Places_in_Valparai_mekpwe.png",
    date: "December 30, 2026",
    readTime: "5 min read",
    category: "Travel Guide",
    author: "Valparai Wanderer",
    featured: false,
  },
  {
    id: 4,
    title: "Valparai Tour Package from Coimbatore: Price, Route & Pickup",
    slug: "valparai-tour-package-from-coimbatore-guide",
    excerpt: "How to plan a Valparai trip from Coimbatore: pickup and drop for \u20b93,000 extra, package prices from \u20b9600 per person, route via Pollachi and the 40 hairpin bends.",
    content: [
      { type: "paragraph", text: "Most travellers reach Valparai through Pollachi, but if you are starting from Coimbatore, you do not need to arrange separate transport. We offer Coimbatore pickup and drop as an add-on for ₹3,000 extra on our Valparai packages." },
      { type: "heading", text: "The route: Coimbatore to Valparai" },
      { type: "paragraph", text: "From Coimbatore we drive to Pollachi, then climb the famous 40 hairpin bends through Aliyar Dam, Monkey Falls and forest viewpoints into Valparai's tea estates. The drive itself is part of the experience — mist, valleys and photo stops on the way." },
      { type: "heading", text: "Package prices" },
      { type: "paragraph", text: "1 Day Valparai Explorer starts from ₹600 per person for larger groups (₹1,250 per person for a group of 4). The 2-day package is ₹2,500 per person and the 3-day Valparai and Athirapalli package is ₹4,000 per person, both for a group of 4 with stay and private vehicle included." },
      { type: "paragraph", text: "Add Coimbatore pickup and drop for ₹3,000 extra per trip. Optional food is ₹400 per person per day (1 breakfast and 1 dinner), and entry tickets for all tourist places are ₹350 per person." },
      { type: "heading", text: "Which package should you choose?" },
      { type: "paragraph", text: "One day is enough for a quick sightseeing trip. Two days is the best weekend plan. Choose 3 days if you want Athirapalli Falls, and 4 days for Parambikulam, Athirapalli and Valparai together." },
      { type: "quote", text: "Tip: For a 1-day trip from Coimbatore, start early in the morning so you get full sightseeing time in Valparai." },
      { type: "heading", text: "Book on WhatsApp" },
      { type: "paragraph", text: "Message 79041 99605 with your dates, group size and Coimbatore pickup point. We will confirm the total price, vehicle and route before you book." },
    ],
    image: "https://res.cloudinary.com/dvtpfyaf6/image/upload/v1778143150/Top_10_Tourist_Places_in_Valparai_mekpwe.png",
    date: "December 30, 2026",
    readTime: "4 min read",
    category: "Travel Guide",
    author: "Valparai Wanderer",
    featured: false,
  },
];
