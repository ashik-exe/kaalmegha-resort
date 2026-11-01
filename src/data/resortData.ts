export interface Villa {
  id: string;
  name: string;
  tier: 'Royal' | 'Presidential' | 'Super Luxury' | 'Luxury' | 'Deluxe';
  pricePerNight: number;
  size: string;
  capacity: string;
  bedrooms: number;
  bathrooms: number;
  description: string;
  features: string[];
  image: string;
  gallery: string[];
  tag?: string;
}

export interface DiningMenuItem {
  tierName: 'SILVER' | 'GOLD' | 'PLATINUM';
  cuisine: 'Bangla Menu' | 'Mughol Menu' | 'Continental Menu';
  items: string[];
  approxRate: number;
}

export interface CuisineCourse {
  courseName: 'BREAKFAST' | 'LUNCH' | 'DINNER';
  courseNameBn: string;
  items: string[];
}

export interface CuisineOption {
  cuisine: 'Bangla Menu' | 'Mughol Menu' | 'Continental Menu';
  cuisineBn: string;
  description: string;
  courses: CuisineCourse[];
}

export interface VerifiedDiningPackage {
  id: 'silver' | 'gold' | 'platinum';
  tierName: 'SILVER' | 'GOLD' | 'PLATINUM';
  tierNameBn: string;
  priceBDT: number;
  formattedPrice: string;
  tagline: string;
  taglineBn: string;
  badge?: string;
  cuisines: CuisineOption[];
  pricingNotice: string;
}

export interface CuisineExperience {
  id: string;
  title: string;
  titleBn: string;
  subtitle: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface DiningAtmosphereItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  caption: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  category: 'Sports & Adventure' | 'Wellness' | 'Recreation';
  description: string;
  image: string;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface LifestyleItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Aerial & Grounds' | 'Villas & Interiors' | 'Thermal & Pool' | 'Forest & Trails';
  image: string;
}

export const RESORT_CONTACT = {
  name: "Kaalmegha Country Club & Resort",
  officialTitle: "kalmegha home",
  tagline: "Your perfect get away awaits!",
  subTagline: "Luxury Redefined in the lap of Unspoiled Wilderness.",
  officialWebsite: "https://www.kaalmegha.com/",
  logo: "/assets/logo/logo-header.png",
  favicon: "/assets/logo/favicon.png",
  
  resortOffice: {
    title: "Resort Office",
    address: "Talepabad, Kalmegha - 1950, Gazipur, Bangladesh",
    note: "Nestled in natural Sal forest"
  },
  
  headOffice: {
    title: "Dhaka Head Office",
    address: "House - 10/C, Road - 95, Gulshan-2 (Behind Pink City), Dhaka - 1212",
    note: "Corporate reservations & consultation"
  },
  
  hotlines: [
    "01766668475",
    "01766668415",
    "01766668442",
    "01766668446",
    "01766668476"
  ],
  
  primaryPhone: "01766668475",
  whatsappNumber: "+8801766668475",
  email: "info@kaalmegha.com",
  
  // Official terms from published Terms & Conditions page
  terms: {
    ratesPolicy: "All rates are exclusive of a 10% Service Charge and 15% VAT on Rent.",
    checkInTime: "1:00 PM",
    checkOutTime: "11:00 AM",
    lateCheckoutPolicy: "Late check-out beyond 11 AM will incur a fee of BDT 5,000 per hour.",
    occupancyRules: "Four-bedroom villas accommodate up to 8 guests (maximum 12 guests). Three-bedroom villas accommodate up to 6 guests (maximum 9 guests).",
    bookingConfirmation: "Advance deposit required to confirm reservations. Balance payable at check-in."
  },
  
  googleMapsUrl: "https://maps.google.com/?q=Kaalmegha+Country+Club+and+Resort+Gazipur",
  facebookUrl: "https://www.facebook.com/kaalmeghacountryclub"
};

export const VILLAS_DATA: Villa[] = [
  {
    id: "royal-villa-1",
    name: "ROYAL VILLA-1",
    tier: "Royal",
    pricePerNight: 38450,
    size: "5,000 sq. ft.",
    capacity: "Up to 12 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "The Royal Villa, which is 5,000 square feet in size and can comfortably house up to 12 people, provides a wonderful setting for larger groups and family get-togethers. Everyone is guaranteed a restful night's sleep thanks to the four king-size bedrooms, spacious ensuite bathrooms, and sophisticated vanity areas. Step outside to find a private haven with a pool overlook.",
    features: [
      "5,000 sq. ft. Total Space",
      "4 King-Size Ensuite Bedrooms",
      "Accommodates up to 12 Guests",
      "Sculpted Marble Staircases & Teak Wood Doors",
      "Private Balcony with Pool Overlook",
      "24-Hour Hot Jacuzzi Privileges",
      "Dedicated Room Service"
    ],
    image: "/assets/villas/royal-villa-1.jpg",
    gallery: [
      "/assets/villas/royal-villa-1.jpg",
      "/assets/gallery/lounge-living.jpg",
      "/assets/gallery/bedroom-interior.jpg"
    ],
    tag: "Flagship Luxury"
  },
  {
    id: "royal-villa-2",
    name: "ROYAL VILLA-2",
    tier: "Royal",
    pricePerNight: 38450,
    size: "5,000 sq. ft.",
    capacity: "Up to 12 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Designed with expansive four-bedroom living quarters, Italian marble flooring, and private veranda lounges for ultimate comfort in the wilderness.",
    features: [
      "5,000 sq. ft. Private Duplex Compound",
      "4 Spacious King Ensuite Bedrooms",
      "Accommodates up to 12 Guests",
      "Lush Forest Canopy & Garden Views",
      "24-Hour Hot Jacuzzi Access",
      "Outdoor Seating Patio",
      "High-Speed Internet & Generator Backup"
    ],
    image: "/assets/villas/royal-villa-2.jpg",
    gallery: [
      "/assets/villas/royal-villa-2.jpg",
      "/assets/gallery/terrace-chairs.jpg",
      "/assets/gallery/villa-deck.jpg"
    ]
  },
  {
    id: "presidential-1",
    name: "PRESIDENTIAL - 1",
    tier: "Presidential",
    pricePerNight: 34400,
    size: "4,500 sq. ft.",
    capacity: "Up to 10 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Featuring high vaulted ceilings, elegant teak wood doors with etched glass, and peaceful forest views from every room.",
    features: [
      "4 Luxury Bedrooms with Attached Baths",
      "Teak Wood Doors with Etched Glass Details",
      "Spacious Living and Dining Salons",
      "Private Lawn Enclosure",
      "Complimentary Horse Riding Access",
      "24-Hour Hot Jacuzzi Privileges"
    ],
    image: "/assets/villas/presidential-1.jpg",
    gallery: [
      "/assets/villas/presidential-1.jpg",
      "/assets/gallery/forest-canopy.jpg"
    ],
    tag: "Most Popular"
  },
  {
    id: "presidential-2",
    name: "PRESIDENTIAL - 2",
    tier: "Presidential",
    pricePerNight: 32140,
    size: "4,200 sq. ft.",
    capacity: "Up to 10 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Set adjacent to the lakeside trail, offering total privacy and serenity for discerning families.",
    features: [
      "4 King Bedrooms with Garden Vistas",
      "Large Shaded Veranda with Sitting Area",
      "Customized Grass-Crete Courtyard Paths",
      "Attached Ensuite Bathrooms with Modern Fixtures",
      "24/7 Security and Butler Support"
    ],
    image: "/assets/villas/presidential-2.jpg",
    gallery: [
      "/assets/villas/presidential-2.jpg",
      "/assets/gallery/garden-walkway.jpg"
    ]
  },
  {
    id: "super-luxury-1",
    name: "SUPER LUXURY- 1",
    tier: "Super Luxury",
    pricePerNight: 30900,
    size: "5,000 sq. ft.",
    capacity: "Up to 10 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "This uniquely designed four-bedroom villa has a total building space of 5,000 sq. ft., allowing breathtaking forest views, elegant architectural finishes, and an open layout tailored for luxury relaxation.",
    features: [
      "5,000 sq. ft. Total Building Space",
      "4 Bedrooms with Forest View Balconies",
      "Grand Living Salon with High Ceilings",
      "Etched Glass and Hand-Wrought Iron Details",
      "24-Hour Hot Jacuzzi Access"
    ],
    image: "/assets/villas/super-luxury-1.jpg",
    gallery: [
      "/assets/villas/super-luxury-1.jpg",
      "/assets/gallery/lounge-living.jpg"
    ]
  },
  {
    id: "super-luxury-2",
    name: "SUPER LUXURY- 2",
    tier: "Super Luxury",
    pricePerNight: 30900,
    size: "5,000 sq. ft.",
    capacity: "Up to 10 Guests",
    bedrooms: 4,
    bathrooms: 4,
    description: "This uniquely designed four-bedroom villa has a total building space of 5,000 sq. ft., allowing breathtaking forest views, expansive private verandas, and peaceful woodland surroundings.",
    features: [
      "5,000 sq. ft. Floor Space",
      "4 Attached Master Bathrooms",
      "Expansive Open Veranda",
      "Direct Trail Access to Lake and Jacuzzi",
      "Modern Amenities and Extravagant Textures"
    ],
    image: "/assets/villas/super-luxury-2.jpg",
    gallery: [
      "/assets/villas/super-luxury-2.jpg"
    ]
  },
  {
    id: "luxury-3",
    name: "LUXURY - 3 (Villa Serenity)",
    tier: "Luxury",
    pricePerNight: 28200,
    size: "3,800 sq. ft.",
    capacity: "Up to 8 Guests",
    bedrooms: 3,
    bathrooms: 3,
    description: "Our luxury villas, living up to its name, newly built villa serenity, offer peace and tranquility like no other! Sitting in a peaceful corner of the property, surrounded by tall trees and singing birds.",
    features: [
      "Newly Built Villa Serenity",
      "3 Private Bedrooms with Ensuite Baths",
      "Unmatched Peace and Seclusion",
      "Surrounded by Natural Forest Flora",
      "Complimentary Mountain Bikes & Jacuzzi Access"
    ],
    image: "/assets/villas/luxury-3.jpg",
    gallery: [
      "/assets/villas/luxury-3.jpg"
    ],
    tag: "Newly Built"
  },
  {
    id: "luxury-1",
    name: "LUXURY - 1",
    tier: "Luxury",
    pricePerNight: 25790,
    size: "3,500 sq. ft.",
    capacity: "Up to 8 Guests",
    bedrooms: 3,
    bathrooms: 3,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Three comfortable bedrooms ideal for family getaways from the city.",
    features: [
      "3 Well-Appointed King Bedrooms",
      "Cozy Family Lounge and Dining Area",
      "Outdoor Garden Seating",
      "Teak Details & Marble Floors",
      "24-Hour Hot Jacuzzi Access"
    ],
    image: "/assets/villas/luxury-1.jpg",
    gallery: [
      "/assets/villas/luxury-1.jpg"
    ]
  },
  {
    id: "luxury-2",
    name: "LUXURY - 2",
    tier: "Luxury",
    pricePerNight: 25790,
    size: "3,500 sq. ft.",
    capacity: "Up to 8 Guests",
    bedrooms: 3,
    bathrooms: 3,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Located within steps of the main pool and open-air hot jacuzzi.",
    features: [
      "3 Spacious Bedrooms",
      "Pool and Greenery Outlook",
      "Modern Air Conditioning in All Chambers",
      "Complimentary Resort Activities",
      "High-Speed WiFi"
    ],
    image: "/assets/villas/luxury-2.jpg",
    gallery: [
      "/assets/villas/luxury-2.jpg"
    ]
  },
  {
    id: "deluxe-1",
    name: "DELUXE - 1",
    tier: "Deluxe",
    pricePerNight: 24650,
    size: "3,000 sq. ft.",
    capacity: "Up to 6 Guests",
    bedrooms: 3,
    bathrooms: 2,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. A warm and welcoming sanctuary for smaller families.",
    features: [
      "3 Comfortable Bedrooms",
      "Close to Children's Playground and Sports Zone",
      "Private Lawn and Veranda",
      "Hot Water and Full Generator Backup",
      "Access to All Resort Amenities"
    ],
    image: "/assets/villas/deluxe-1.jpg",
    gallery: [
      "/assets/villas/deluxe-1.jpg"
    ]
  },
  {
    id: "deluxe-2",
    name: "DELUXE - 2",
    tier: "Deluxe",
    pricePerNight: 22450,
    size: "2,600 sq. ft.",
    capacity: "Up to 6 Guests",
    bedrooms: 2,
    bathrooms: 2,
    description: "Surrounded by lush greenery and breathtaking views, this private luxury villa exudes an air of refinement and exclusivity. Our most accessible villa rate without sacrificing luxury and nature.",
    features: [
      "2 King Bedrooms with Ensuite Baths",
      "Scenic Forest Frontage",
      "Quiet Courtyard Setting",
      "Full Access to 24/7 Jacuzzi and Lake Boating",
      "Best Value Offering"
    ],
    image: "/assets/villas/deluxe-2.jpg",
    gallery: [
      "/assets/villas/deluxe-2.jpg"
    ]
  }
];

export const AUTHENTIC_FOOD_MENUS: DiningMenuItem[] = [
  {
    tierName: "SILVER",
    cuisine: "Bangla Menu",
    approxRate: 2190,
    items: [
      "Breakfast: Laccha Parata, Sujir Halwa, Mixed-Vegetable, Egg Omelette/Poached, Seasonal Fruits, Milk Tea / Cappuccino",
      "Lunch: Gramer Ghore Pala Morog, Loitta Fish Fry, Bahari Bhorta (5 Types), Ghono Daal, Gondhoraj Ghol, Nolengurer Rosogolla, Plain/Red Rice",
      "Dinner: Morog Polao, Tok-misti Begun, Amshotto Diye Dim, Pudding, Green Salad, Soft Drinks"
    ]
  },
  {
    tierName: "SILVER",
    cuisine: "Mughol Menu",
    approxRate: 2190,
    items: [
      "Breakfast: Luchi, Labra, Egg Bhujri, Nolengurer Rosogolla, Milk Tea / Cappuccino",
      "Lunch: Beef Tehari, Jali Kabab, Kolar Mochar Bora, Gondhoraj Ghol, Doi - Misti",
      "Dinner: Chicken BBQ, Naan Ruti, Veg Navratan, Daal Makhni, Raita Salad, Kulfi, Soft Drinks"
    ]
  },
  {
    tierName: "SILVER",
    cuisine: "Continental Menu",
    approxRate: 2190,
    items: [
      "Breakfast: Chicken Sausage, Scrambled Eggs, Roasted Tomato, Toasted Bread, Jam & Butter, Milk Tea / Cappuccino",
      "Lunch: Chicken Steak, Chicken Corn Soup, Sauteed Vegetable & Mushroom, Mashed Potato, Mini Bun, Creme Caramel",
      "Dinner: Pasta [Chicken Alfredo / Beef Bolognese], Pizza [Margherita / Spicy Chicken / Sea Food], Chocolate Mousse"
    ]
  },
  {
    tierName: "GOLD",
    cuisine: "Bangla Menu",
    approxRate: 3190,
    items: [
      "Breakfast: Beef Koliza Bhuna, Laccha Parata, Sujir Halwa, Mixed-Vegetable, Egg Omelette/Poached, Seasonal Fruits, Milk Tea / Cappuccino",
      "Lunch: Gramer Ghore Pala Morog, Fish Paturi, Seasonal Shak, Satkahon (7 Types Vorta), Gondhoraj Ghol, Nolengurer Rosogolla, Plain/Red Rice",
      "Dinner: Achari Beef / Chicken Butter Masala, Chicken BBQ, Naan Ruti, Veg Navratan, Raita Salad, Pudding, Soft Drinks"
    ]
  },
  {
    tierName: "GOLD",
    cuisine: "Mughol Menu",
    approxRate: 3190,
    items: [
      "Breakfast: Khasir Paya, Aloor Dom, Daal Puri, Egg Halwa, Milk Tea / Cappuccino",
      "Lunch: Morog Polao, Beef Rezala, Jali Kabab, Kolar Mochar Chop, Gondhoraj Ghol, Doi - Misti",
      "Dinner: Chicken BBQ, Beef Sheek Kabab, Naan Ruti, Daal Makhni, Raita Salad, Kulfi, Soft Drinks"
    ]
  },
  {
    tierName: "GOLD",
    cuisine: "Continental Menu",
    approxRate: 3190,
    items: [
      "Breakfast: Beef Bacon, Roasted Potato & Tomato, Baked Beans, Toasted Bread, Jam & Butter, Egg Omelette/Poached, Milk Tea / Cappuccino",
      "Lunch: Chicken Steak, Baked Fish in Lemon Butter, Chicken Corn Soup, Spring-Roll, Sauteed Vegetable, Mashed Potato, Creme Caramel",
      "Dinner: Pasta [Chicken Alfredo / Beef Bolognese], Pizza, Chicken Veg Soup, Sea Food Salad, Chocolate Mousse"
    ]
  },
  {
    tierName: "PLATINUM",
    cuisine: "Bangla Menu",
    approxRate: 4190,
    items: [
      "Breakfast: Beef Mogoz Bhuna, Chicken Soup, Laccha Parata, Sujir Halwa, Mixed-Vegetable, Egg Omelette/Poached, Milk Tea / Cappuccino",
      "Lunch: Beef Mezbani, Chitol Macher Kopta, Loitta Fish Fry, Satkahon (7 Types Vorta), Ghono Daal, Gondhoraj Ghol, Nolengurer Rosogolla",
      "Dinner: Vuna Khichuri, Duck Bhuna, Amshotto Diye Dim, Green Salad, Soft Drinks"
    ]
  },
  {
    tierName: "PLATINUM",
    cuisine: "Mughol Menu",
    approxRate: 4190,
    items: [
      "Breakfast: Khasir Paya, Aloo Paratha, Khashir Matha diye Booter Daal, Egg Bhujri, Seasonal Fresh Juice, Seasonal Fruits, Milk Tea / Cappuccino",
      "Lunch: Mutton Kacchi Biryani, Chicken Roast, Jali Kabab, Begun Vhaja, Aloo Bukhara Chutney, Firni, Gondhoraj Ghol, Green Salad",
      "Dinner: Kabab Platter [Beef Sheek, BBQ Chicken, Chicken Alishan & Fish BBQ], Naan Ruti, Veg Navratan, Daal Makhni, Shahi Tukra, Kulfi"
    ]
  },
  {
    tierName: "PLATINUM",
    cuisine: "Continental Menu",
    approxRate: 4190,
    items: [
      "Breakfast: Eggs Benedict, French Toast, Hash Brown, Chicken Sausage, Beef Bacon, Roasted Potato & Tomato, Seasonal Fresh Juice, Cappuccino",
      "Lunch: Beef Steak, Baked Fish in Lemon Butter, Chicken Corn Soup, Mashed Potato, Sauteed Vegetable & Mushroom, Creme Caramel",
      "Dinner: Crispy Calamari Rings, Grilled Crab, Pasta, Pizza [Margherita / Spicy Chicken / Sea Food], Cashew Nut Salad, Chocolate Mousse"
    ]
  }
];

export const VERIFIED_DINING_PACKAGES: VerifiedDiningPackage[] = [
  {
    id: "silver",
    tierName: "SILVER",
    tierNameBn: "সিলভার প্যাকেজ",
    priceBDT: 2190,
    formattedPrice: "BDT 2,190",
    tagline: "Essential woodland dining experience with authentic three-course resort menus.",
    taglineBn: "প্রাকৃতিক পরিবেশে ৩ বেলার পুষ্টিকর ও সুস্বাদু খাবারের অনন্য প্যাকেজ।",
    pricingNotice: "Package pricing conditions should be confirmed directly with the resort reservation desk.",
    cuisines: [
      {
        cuisine: "Bangla Menu",
        cuisineBn: "ঐতিহ্যবাহী বাংলা মেনু",
        description: "Classic Bengali flavours featuring local country fowl, fresh loitta fry, five signature bhortas, and aromatic desserts.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Laccha Parata / Luchi", "Sujir Halwa", "Special Mixed-Vegetable", "Egg Omelette / Poached", "Seasonal Fresh Fruits", "Milk Tea / Cappuccino", "Bottled Water (500ml)"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Plain Rice / Red Rice", "Gramer Ghore Pala Morog (1pc)", "Loitta Fish Fry", "Bahari Bhorta (5 Types)", "Ghono Daal", "Gondhoraj Ghol", "Nolengurer Rosogolla", "Green Salad"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Morog Polao", "Tok-Misti Begun", "Amshotto Diye Dim", "House Caramel Pudding", "Green Salad", "Soft Drinks & Bottled Water"]
          }
        ]
      },
      {
        cuisine: "Mughol Menu",
        cuisineBn: "মুঘল হেরিটেজ মেনু",
        description: "Rich Awadhi & Mughal traditions with slow-cooked delicacies, fragrant beef tehari, and clay-oven naan.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Luchi", "Labra", "Egg Bhujri", "Nolengurer Rosogolla", "Milk Tea / Cappuccino", "Bottled Water (500ml)"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Beef Tehari", "Jali Kabab", "Kolar Mochar Bora", "Gondhoraj Ghol", "Doi - Misti", "Bottled Water (500ml)"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Chicken BBQ", "Naan Ruti", "Veg Navratan", "Daal Makhni", "Raita Salad", "Traditional Kulfi", "Soft Drinks"]
          }
        ]
      },
      {
        cuisine: "Continental Menu",
        cuisineBn: "কন্টিনেন্টাল মেনু",
        description: "Carefully balanced international dishes featuring grilled steaks, handcrafted pastas, and oven-fired pizza.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Chicken Sausage", "Scrambled Eggs", "Roasted Herb Tomato", "Toasted Bread with Jam & Butter", "Milk Tea / Cappuccino", "Bottled Water"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Chicken Steak", "Chicken Corn Soup", "Sauteed Seasonal Vegetables", "Sauteed Mushroom", "Creamy Mashed Potato", "Mini Bun", "Creme Caramel"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Pasta (Chicken Alfredo / Beef Bolognese)", "Stone-Baked Pizza (Margherita / Spicy Chicken)", "Chocolate Mousse", "Soft Drinks & Water"]
          }
        ]
      }
    ]
  },
  {
    id: "gold",
    tierName: "GOLD",
    tierNameBn: "গোল্ড প্যাকেজ",
    priceBDT: 3190,
    formattedPrice: "BDT 3,190",
    tagline: "Elevated culinary indulgence with premium meat cuts, river catch, and royal banquets.",
    taglineBn: "রাজকীয় মেহমানদারির অপূর্ব সমাহার — স্পেশাল খাসির পায়া, কাবাব ও সি-ফুড।",
    badge: "Most Popular",
    pricingNotice: "Package pricing conditions should be confirmed directly with the resort reservation desk.",
    cuisines: [
      {
        cuisine: "Bangla Menu",
        cuisineBn: "ঐতিহ্যবাহী বাংলা মেনু",
        description: "Enriched village recipes featuring spicy beef koliza, authentic fish paturi, seven-variety Satkahon bhortas, and barbecue.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Beef Koliza Bhuna", "Laccha Parata", "Sujir Halwa", "Mixed-Vegetable", "Egg Omelette / Poached", "Fresh Fruits", "Milk Tea / Cappuccino"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Gramer Ghore Pala Morog (1pc)", "Fish Paturi in Banana Leaf", "Seasonal Shak", "Satkahon (7 Types Vorta)", "Gondhoraj Ghol", "Nolengurer Rosogolla", "Plain/Red Rice"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Achari Beef / Chicken Butter Masala", "Chicken BBQ", "Naan Ruti", "Veg Navratan", "Raita Salad", "Caramel Pudding", "Soft Drinks"]
          }
        ]
      },
      {
        cuisine: "Mughol Menu",
        cuisineBn: "মুঘল হেরিটেজ মেনু",
        description: "Slow-simmered Khasir Paya, tender Beef Rezala, fragrant Morog Polao, and charcoal grilled Sheek Kabab.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Khasir Paya (Slow Cooked)", "Aloor Dom", "Daal Puri", "Egg Halwa", "Milk Tea / Cappuccino", "Bottled Water"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Morog Polao", "Beef Rezala", "Jali Kabab", "Kolar Mochar Chop", "Gondhoraj Ghol", "Doi - Misti", "Bottled Water"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Chicken BBQ", "Beef Sheek Kabab", "Butter Naan Ruti", "Daal Makhni", "Raita Salad", "Royal Kulfi", "Soft Drinks"]
          }
        ]
      },
      {
        cuisine: "Continental Menu",
        cuisineBn: "কন্টিনেন্টাল মেনু",
        description: "Savory beef bacon, baked fish in delicate lemon butter, spring rolls, and seafood soup.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Beef Bacon", "Baked Beans", "Roasted Herb Potato & Tomato", "Toasted Artisan Bread", "Jam & Butter", "Egg Omelette / Poached", "Cappuccino"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Chicken Steak", "Baked Fish in Lemon Butter", "Chicken Corn Soup", "Crispy Spring-Roll", "Sauteed Vegetables", "Mashed Potato", "Creme Caramel"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Pasta [Chicken Alfredo / Beef Bolognese]", "Special Pizza Spread", "Chicken Veg Soup", "Sea Food Salad", "Chocolate Mousse", "Soft Drinks"]
          }
        ]
      }
    ]
  },
  {
    id: "platinum",
    tierName: "PLATINUM",
    tierNameBn: "প্লাটিনাম প্যাকেজ",
    priceBDT: 4190,
    formattedPrice: "BDT 4,190",
    tagline: "The pinnacle of luxury resort dining with Mutton Kacchi, Beef Mezbani, Duck Bhuna, and Grilled Crab.",
    taglineBn: "সর্বোচ্চ আভিজাত্যের ভোজ — কাচ্চি বিরিয়ানি, মেজবানি গরুর মাংস, হাঁসের ভুনা ও সিফুড প্ল্যাটার।",
    badge: "Executive Reserve",
    pricingNotice: "Package pricing conditions should be confirmed directly with the resort reservation desk.",
    cuisines: [
      {
        cuisine: "Bangla Menu",
        cuisineBn: "ঐতিহ্যবাহী বাংলা মেনু",
        description: "Chittagong-style Beef Mezbani, Chitol Kopta, spicy Duck Bhuna with Vuna Khichuri, and Beef Mogoz Bhuna.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Beef Mogoz Bhuna", "Chicken Soup", "Laccha Parata", "Sujir Halwa", "Special Mixed-Vegetable", "Egg Omelette / Poached", "Milk Tea / Cappuccino"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Beef Mezbani", "Chitol Macher Kopta", "Loitta Fish Fry", "Satkahon (7 Types Vorta)", "Ghono Daal", "Gondhoraj Ghol", "Nolengurer Rosogolla", "Plain/Red Rice"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Vuna Khichuri", "Duck Bhuna (হাঁসের ভুনা)", "Amshotto Diye Dim", "Garden Fresh Salad", "Dessert & Soft Drinks"]
          }
        ]
      },
      {
        cuisine: "Mughol Menu",
        cuisineBn: "মুঘল হেরিটেজ মেনু",
        description: "Aromatic Mutton Kacchi Biryani, rich Shahi Tukra, and an expansive charcoal Kabab Platter with four distinct cuts.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Khasir Paya", "Aloo Paratha", "Khashir Matha diye Booter Daal", "Egg Bhujri", "Seasonal Fresh Juice", "Fresh Seasonal Fruits", "Cappuccino"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Mutton Kacchi Biryani", "Golden Chicken Roast", "Jali Kabab", "Begun Vhaja", "Aloo Bukhara Chutney", "Shahi Firni", "Gondhoraj Ghol"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Grand Kabab Platter [Beef Sheek, BBQ Chicken, Chicken Alishan & Fish BBQ]", "Naan Ruti", "Veg Navratan", "Daal Makhni", "Shahi Tukra", "Kulfi", "Soft Drinks"]
          }
        ]
      },
      {
        cuisine: "Continental Menu",
        cuisineBn: "কন্টিনেন্টাল মেনু",
        description: "Eggs Benedict breakfast, tender Beef Steak lunch, and ocean delicacies including Grilled Crab and Crispy Calamari.",
        courses: [
          {
            courseName: "BREAKFAST",
            courseNameBn: "সকালের নাস্তা",
            items: ["Eggs Benedict", "French Toast", "Hash Browns", "Chicken Sausage & Beef Bacon", "Roasted Tomato", "Seasonal Fresh Juice", "Cappuccino"]
          },
          {
            courseName: "LUNCH",
            courseNameBn: "দুপুরের খাবার",
            items: ["Tender Beef Steak", "Baked Fish in Lemon Butter", "Chicken Corn Soup", "Creamy Mashed Potato", "Sauteed Vegetables & Mushrooms", "Creme Caramel"]
          },
          {
            courseName: "DINNER",
            courseNameBn: "রাতের খাবার",
            items: ["Crispy Calamari Rings", "Grilled Crab", "Pasta [Chicken Alfredo / Beef Bolognese]", "Gourmet Pizza Spread", "Cashew Nut Salad", "Chocolate Mousse"]
          }
        ]
      }
    ]
  }
];

export const CUISINE_EXPERIENCES: CuisineExperience[] = [
  {
    id: "bangla",
    title: "Bengali Heritage Cuisine",
    titleBn: "ঐতিহ্যবাহী বাংলা রন্ধনশৈলী",
    subtitle: "Authentic, rustic flavors celebrating Bangladesh's rich soil and river bounty.",
    description: "Prepared using traditional clay cookware and native spices. Enjoy free-range village chicken (Gramer Pala Morog), artisanal Satkahon (seven varieties of local vegetable and fish bhortas), river catch, and fragrant Gobindobhog rice.",
    image: "/assets/events/dining-buffet.jpg",
    highlights: ["Village Free-Range Chicken", "7-Variety Satkahon Bhortas", "Loitta & Chitol River Fish", "Nolengurer Rosogolla"]
  },
  {
    id: "mughol",
    title: "Royal Mughlai Traditions",
    titleBn: "মুঘলাই আভিজাত্য ও শাহি দস্তরখান",
    subtitle: "Grand feasts steeped in ancient Awadhi spices, slow fire, and clay ovens.",
    description: "From dawn slow-cooked Khasir Paya paired with hot Daal Puri to fragrant Mutton Kacchi Biryani and charcoal-fired Kabab Platters (Beef Sheek, Chicken Alishan, Fish BBQ) accompanied by rich Shahi Tukra and artisanal Kulfi.",
    image: "/assets/dining/dining-atmosphere-1.jpg",
    highlights: ["Slow-Simmered Khasir Paya", "Mutton Kacchi Biryani", "Charcoal Kabab Platter", "Authentic Shahi Tukra"]
  },
  {
    id: "continental",
    title: "Contemporary Continental",
    titleBn: "সমসাময়িক কন্টিনেন্টাল ডাইনিং",
    subtitle: "Refined international dining for the global, discerning resort guest.",
    description: "Wake up to Eggs Benedict, French Toast, and fresh juices followed by pan-seared Beef Steak, baked fish in delicate lemon-butter reduction, stone-baked pizzas, and delicate desserts including chocolate mousse and creme caramel.",
    image: "/assets/dining/dining-hero.jpg",
    highlights: ["Eggs Benedict & French Toast", "Pan-Seared Beef Steak", "Baked Lemon Butter Fish", "Wood-Fired Pizza & Pasta"]
  }
];

export const DINING_ATMOSPHERE: DiningAtmosphereItem[] = [
  {
    id: "grand-hall",
    title: "The Main Dining Pavilion",
    subtitle: "Spacious, high-vaulted architectural hall with garden panoramic windows.",
    image: "/assets/dining/dining-hero.jpg",
    caption: "The central dining room at Kaalmegha accommodates intimate family dinners and grand resort banquets."
  },
  {
    id: "garden-terrace",
    title: "Veranda & Forest-Edge Seating",
    subtitle: "Open-air shaded dining immersed in the natural breeze of the Sal forest.",
    image: "/assets/dining/dining-atmosphere-1.jpg",
    caption: "Dine surrounded by mature native greenery, songbirds, and serene forest views."
  },
  {
    id: "buffet-spread",
    title: "Artisanal Buffet & Live Counters",
    subtitle: "Freshly prepared morning, noon, and evening culinary stations.",
    image: "/assets/events/dining-buffet.jpg",
    caption: "Generous buffet spreads featuring seasonal salads, warm breads, and specialty dishes."
  },
  {
    id: "alfresco-patio",
    title: "Evening Patio & Firepit Gatherings",
    subtitle: "Gentle lighting and woodland serenity for starlit conversations.",
    image: "/assets/dining/dining-atmosphere-2.jpg",
    caption: "Perfect for lingering over warm cappuccino, masala tea, and barbecue under the night sky."
  }
];


export const AUTHENTIC_AMENITIES: AmenityItem[] = [
  {
    id: "horse-riding",
    title: "Horse Riding",
    category: "Sports & Adventure",
    description: "Experience the thrill of horse riding at Kaalmegha Country Club and Resort, where guests of all skill levels can enjoy a scenic ride through our lush landscapes. Well-trained horses and expert guides ensure a safe and enjoyable adventure.",
    image: "/assets/amenities/horse-riding.jpg"
  },
  {
    id: "hot-jacuzzi",
    title: "Open Air Jacuzzi (24 Hours)",
    category: "Wellness",
    description: "Professionally designed open-air hot Jacuzzi means total relaxation and fun for you and your family. Whether it's winter or summer, your private Jacuzzi is open 24 hours round the year.",
    image: "/assets/about/open-air-jacuzzi.jpg"
  },
  {
    id: "cycling",
    title: "Cycling",
    category: "Sports & Adventure",
    description: "Explore the scenic paths and winding trails of our resort on complimentary bicycles, breathing fresh air under the tall canopy of the Sal forest.",
    image: "/assets/amenities/cycling.jpg"
  },
  {
    id: "hiking",
    title: "Hiking",
    category: "Sports & Adventure",
    description: "Immerse yourself in nature on our peaceful forest trails, ideal for quiet morning walks, wildlife viewing, and rejuvenating fresh air.",
    image: "/assets/amenities/hiking.jpg"
  },
  {
    id: "children-playground",
    title: "Children Playground",
    category: "Recreation",
    description: "A secure, spacious open-air play arena designed for children of all ages to play freely surrounded by trees and greenery.",
    image: "/assets/amenities/children-playground.jpg"
  },
  {
    id: "fishing",
    title: "Fishing",
    category: "Recreation",
    description: "Relax by the resort lake with rod and reel. Our catch-and-release fishing provides peaceful leisure in a scenic waterside setting.",
    image: "/assets/amenities/fishing.jpg"
  },
  {
    id: "boat-ride",
    title: "Boat Ride & Kayaking",
    category: "Recreation",
    description: "Enjoy peaceful paddle boat rides and kayaking across our calm, private natural lake.",
    image: "/assets/amenities/boating.jpg"
  },
  {
    id: "sports-fields",
    title: "Sports (Football, Tennis, Golf & Archery)",
    category: "Sports & Adventure",
    description: "Maintain your active lifestyle with our full-sized football pitch, tennis courts, archery range, and golf putting green.",
    image: "/assets/amenities/football.jpg"
  }
];

export const AUTHENTIC_EVENTS: EventItem[] = [
  {
    id: "destination-wedding",
    title: "Destination Weddings at Kaalmegha",
    description: "Host an unforgettable fairytale wedding on our sprawling open lawn. Celebrate your special moments surrounded by natural forest and elegant arrangements.",
    image: "/assets/events/destination-wedding.jpg"
  },
  {
    id: "corporate-events",
    title: "Corporate Events & Retreats",
    description: "From leadership offsites to team-building symposiums, Kaalmegha provides the ideal backdrop with conference halls, open spaces, and premium villas.",
    image: "/assets/events/corporate.jpg"
  },
  {
    id: "birthday-celebrations",
    title: "Birthday & Family Celebrations",
    description: "Create cherished memories with family and friends in a private villa environment with customized decor, lawn catering, and music.",
    image: "/assets/events/birthday.jpg"
  },
  {
    id: "rainy-season-beauty",
    title: "Mesmerizing Beauty of Rainy Season",
    description: "Experience the lush romance of the monsoon as fresh rain washes over the Sal forest and makes the resort greenery come alive.",
    image: "/assets/events/rainy-season.jpg"
  }
];

export const AUTHENTIC_LIFESTYLES: LifestyleItem[] = [
  {
    id: "baishakh",
    title: "এই বৈশাখে মাটির টানে প্রকৃতির কাছাকাছি!",
    subtitle: "Pahela Baishakh Celebration",
    description: "Celebrate the Bengali New Year surrounded by untouched nature, traditional cuisine, folk tunes, and festive colors.",
    image: "/assets/events/dining-buffet.jpg"
  },
  {
    id: "family-retreat",
    title: "Unwind and Bond: Family Retreat",
    subtitle: "Cherished Family Moments",
    description: "Step away from urban noise. Bond with loved ones over open-air jacuzzis, outdoor games, and quiet walks along forest paths.",
    image: "/assets/gallery/resort-gate-lawn.jpg"
  },
  {
    id: "candlelight-dinner",
    title: "Experience Romance: Couple Candlelight Dinners",
    subtitle: "Romantic Wilderness Dinners",
    description: "Enjoy an intimate private candlelight dinner set under the stars with personalized table service in the quiet of the woods.",
    image: "/assets/gallery/night-pool.jpg"
  },
  {
    id: "prayer-place",
    title: "Prayer Place",
    subtitle: "Dedicated Spiritual Sanctuary",
    description: "Peaceful and serene dedicated prayer facilities on resort grounds for spiritual reflection and daily prayers.",
    image: "/assets/gallery/garden-walkway.jpg"
  }
];

export const AUTHENTIC_GALLERY: GalleryPhoto[] = [
  {
    id: "g1",
    title: "Aerial View of Kaalmegha Country Club & Resort",
    category: "Aerial & Grounds",
    image: "/assets/about/aerial-view.jpg"
  },
  {
    id: "g2",
    title: "Resort Entrance Gate & Sprawling Lawn",
    category: "Aerial & Grounds",
    image: "/assets/gallery/resort-gate-lawn.jpg"
  },
  {
    id: "g3",
    title: "24-Hour Open-Air Hot Jacuzzi in Forest",
    category: "Thermal & Pool",
    image: "/assets/about/open-air-jacuzzi.jpg"
  },
  {
    id: "g4",
    title: "Poolside Wilderness & Botanical Borders",
    category: "Thermal & Pool",
    image: "/assets/about/pool-wilderness.jpg"
  },
  {
    id: "g5",
    title: "Night Swimming Pool Atmosphere",
    category: "Thermal & Pool",
    image: "/assets/gallery/night-pool.jpg"
  },
  {
    id: "g6",
    title: "Royal Villa Private Balcony Overlooking Pool",
    category: "Villas & Interiors",
    image: "/assets/gallery/villa-deck.jpg"
  },
  {
    id: "g7",
    title: "Master Bedroom Suite Interior",
    category: "Villas & Interiors",
    image: "/assets/gallery/bedroom-interior.jpg"
  },
  {
    id: "g8",
    title: "Villa Living Chamber & Teak Wood Doors",
    category: "Villas & Interiors",
    image: "/assets/gallery/lounge-living.jpg"
  },
  {
    id: "g9",
    title: "Forest Villa Secluded Cottage in Trees",
    category: "Villas & Interiors",
    image: "/assets/gallery/wood-cottage.jpg"
  },
  {
    id: "g10",
    title: "Gentle Horse Riding on Sal Forest Trails",
    category: "Forest & Trails",
    image: "/assets/amenities/horse-riding.jpg"
  },
  {
    id: "g11",
    title: "Natural Sal Forest Canopy & Walking Trail",
    category: "Forest & Trails",
    image: "/assets/gallery/forest-canopy.jpg"
  },
  {
    id: "g12",
    title: "Lake Boating & Catch-and-Release Fishing",
    category: "Forest & Trails",
    image: "/assets/amenities/boating.jpg"
  }
];
