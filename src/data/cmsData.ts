import { CMSData } from "../types";

export const INITIAL_CMS_DATA: CMSData = {
  colors: {
    primary: "#1FA6A6",       // Soft teal
    secondary: "#9FE3E3",     // Aqua blue
    accent: "#D7F24A",        // Lime green / soft neon highlight
    background: "#F2F9F9",    // Very light mint background
    text: "#1E293B",          // Slate-900 / dark charcoal
  },
  logoText: "neermala",
  hero: {
    subtitle: "Dermatology & Skin Care",
    title: "Treat your skin with the best treatment.",
    description: "Consequat fermentum torquent vehicula per morbi. Nunc sit magnis eros eleifend quam primis ad nam felis. Experience standard-setting results and ultimate relaxation in our premium clinics.",
    imageUrl: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=1200&auto=format&fit=crop", // Premium skincare image with glowing aesthetic
    primaryCtaText: "Book Consultation",
    secondaryCtaText: "View Treatments",
  },
  stats: [
    { label: "Years Experience", value: "15+" },
    { label: "Treatments Done", value: "10k+" },
    { label: "Client Satisfaction", value: "98%" },
  ],
  services: [
    {
      id: "hydrafacial",
      title: "HydraFacial Deluxe",
      description: "An invigorating 3-step treatment that deep-cleanses, exfoliates, extracts impurities, and hydrates the skin with clinical super-serums.",
      category: "facial",
      price: "$179",
      duration: "45 mins",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
      features: ["Deep pore cleansing", "Pain-free vacuum extractions", "Antioxidant & Peptide infusion", "Immediate vibrant glow"]
    },
    {
      id: "botox",
      title: "Botox & Fillers",
      description: "FDA-approved cosmetic injectables that target active fine lines, restore youthful volume, and outline natural contours beautifully.",
      category: "injectables",
      price: "$12/unit",
      duration: "30 mins",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
      features: ["FDA approved treatments", "Administered by expert clinicians", "Restores lost volume & hydration", "Minimizes forehead & brow lines"]
    },
    {
      id: "acne",
      title: "Clinical Acne Therapy",
      description: "A targeted clarifying treatment incorporating customized chemical peels, high-frequency therapies, and blue light sanitizing.",
      category: "facial",
      price: "$149",
      duration: "60 mins",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
      features: ["Soothes active breakouts", "Cleanses deep underlying oil", "Tailored treatment serums", "Custom home-care skin regimen"]
    },
    {
      id: "rejuvenation",
      title: "Skin Rejuvenation Laser",
      description: "Non-invasive laser therapy targeting redness, sun spots, active pigmentation, and fine lines to produce even skin color.",
      category: "laser",
      price: "$249",
      duration: "50 mins",
      image: "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=600&auto=format&fit=crop",
      features: ["Reduces sun freckles", "Stimulates collagen regeneration", "Treats chronic facial redness", "Minimal down-time expected"]
    },
    {
      id: "chemical-peel",
      title: "Pro-Botanical Chemical Peel",
      description: "An advanced botanical exfoliation that dissolves cellular glue to unveil ultra-smooth, bright and completely fresh skin tissue.",
      category: "facial",
      price: "$119",
      duration: "45 mins",
      image: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=600&auto=format&fit=crop",
      features: ["Improves skin rough texture", "Fades acne spots", "Encourages faster cellular renewal", "Gentle or deep peeling variants"]
    },
    {
      id: "laser-hair",
      title: "Precision Laser Hair Removal",
      description: "Safely removes unwanted body hair permanently using dynamic cooled laser wavelengths suitable for all phototypes.",
      category: "laser",
      price: "$99+",
      duration: "20 mins",
      image: "https://images.unsplash.com/photo-1522337094846-8a811135226c?q=80&w=600&auto=format&fit=crop",
      features: ["Cooling touch protection", "Significantly reduces hair growth", "Applicable on face & body", "Fast and virtual pain-free"]
    },
    {
      id: "microneedling",
      title: "Advanced Microneedling",
      description: "Collagen Induction Therapy using microscopic gold-tipped needles to smooth deep acne scars, stretch marks, and wrinkles.",
      category: "facial",
      price: "$299",
      duration: "75 mins",
      image: "https://images.unsplash.com/photo-1512290902248-076e791e30d4?q=80&w=600&auto=format&fit=crop",
      features: ["FDA-cleared medical device", "Accelerates firm collagen creation", "Includes hyaluronic acid glide", "Improves structural skin firmness"]
    },
    {
      id: "sculpting",
      title: "Facial Sculpting & Microcurrent",
      description: "Natural beauty face lift using cellular currents to contract facial muscles, sculpt jawline contours, and lift brow lines.",
      category: "wellness",
      price: "$139",
      duration: "60 mins",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
      features: ["Instant muscle definition", "Reduces fluid eyes swelling", "Increases tissue circulation", "Pain-free organic lifting effect"]
    }
  ],
  pricing: [
    {
      id: "starter",
      name: "Starter",
      price: "79",
      period: "month",
      description: "Ideal for basic skin health maintenance and a continuous glowing texture.",
      features: [
        "1x Monthly HydraFacial Express",
        "15% Off all other treatments",
        "Expert Skin Assessment",
        "Complimentary Botanical Herbal Tea",
        "Priority online time slot booking"
      ],
      isPopular: false
    },
    {
      id: "premium",
      name: "Premium",
      price: "149",
      period: "month",
      description: "Our signature plan chosen by the majority of our clients to achieve flawless skin.",
      features: [
        "1x Standard HydraFacial or Chemical Peel",
        "1x Custom LED Light Session",
        "20% Off all laser & injectable services",
        "Complimentary Deluxe Skincare Kit Initial",
        "Personalized digital skin tracking dashboard",
        "24/7 Priority Consultant Hotline"
      ],
      isPopular: true
    },
    {
      id: "luxury",
      name: "Luxury VIP",
      price: "229",
      period: "month",
      description: "The peak of premium wellness. Ultimate access to state-of-the-art med spa solutions.",
      features: [
        "1x Microneedling or Laser Rejuvenation",
        "1x Facial Sculpting or Advanced Peel",
        "25% Off ALL clinic treatments",
        "Free seasonal full-size product kit",
        "Includes spouse/friend sharing benefits",
        "Dedicated VIP Lounge access during visits"
      ],
      isPopular: false
    }
  ],
  testimonials: [
    {
      id: "test-1",
      name: "Scarlett Wyatt",
      role: "Beauty Vlogger",
      rating: 5,
      review: "Clean, elegant, and standard-setting! The HydraFacial transformed my skin before my photoshoot. Highly recommend Neermala to anyone seeking natural, luminous skin.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "test-2",
      name: "Victoria Sterling",
      role: "Entrepreneur",
      rating: 5,
      review: "The premium cosmetic injectables look incredibly natural and subtle. The staff's care, cleanliness, and clinical accuracy exceed all my expectations.",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "test-3",
      name: "Eleanor Vance",
      role: "Creative Director",
      rating: 5,
      review: "Absolutely magical! The premium microcurrent facial left my skin feeling tighter instantly. The minty, calm sensory experience of the spa is second to none.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop"
    }
  ],
  blogPosts: [
    {
      id: "blog-1",
      title: "The Ultimate Daily Guide to Luminous, Clear Skin",
      category: "Skincare Science",
      publishDate: "May 15, 2026",
      readTime: "4 min read",
      summary: "Understand the scientifically proven steps, active botanicals, and sleep variables needed to secure a glowing complexion naturally.",
      content: "Achieving glowing skin is less about using twenty products and more about using the exact right active ingredients for your unique skin barrier.\n\nFirst, always cleanse with a sulfate-free botanical wash to maintain hydration. Second, introduce a clinical antioxidant such as stabilized Vitamin C in your morning routine to secure cell protection against free radicals. Finally, always apply broad-spectrum mineral SPF 30+ to prevent sun freckling, collagen loss, and cellular aging.",
      image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?q=80&w=600&auto=format&fit=crop",
      author: {
        name: "Dr. Evelyn Ross",
        role: "Lead Dermatologist",
        avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=200&auto=format&fit=crop"
      }
    },
    {
      id: "blog-2",
      title: "Why HydraFacials Are the Secret Weapon of Beauty Experts",
      category: "Treatment Highlights",
      publishDate: "April 28, 2026",
      readTime: "5 min read",
      summary: "Explore the multi-step vortex extraction mechanism designed to infuse specialized peptides and botanical moisture deep into your pores.",
      content: "Standard facials often push debris deeper or rely on aggressive hand friction. The HydraFacial, however, relies on an advanced physical vortex extraction system.\n\nInitially, glycolic and salicylic acids loosen stubborn cellular build-up. Then, the painless vacuum tip physically vacuums impurities from pores while spraying custom hyaluronic skin serums. There is absolutely zero recovery time, making it the supreme choice right before any red-carpet event.",
      image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=600&auto=format&fit=crop",
      author: {
        name: "Elena Rostova",
        role: "Master Esthetician",
        avatar: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=200&auto=format&fit=crop"
      }
    }
  ],
  team: [
    {
      id: "team-1",
      name: "Dr. Evelyn Ross",
      role: "Lead Aesthetic Physician & Founder",
      bio: "Board-certified cosmetic dermatologist with 15+ years of clinical skin expertise across premium medical spa facilities.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=300&auto=format&fit=crop"
    },
    {
      id: "team-2",
      name: "Elena Rostova",
      role: "Master Esthetician & Skin Coach",
      bio: "Dedicated specialist in specialized clinical facials, biological peel application, and state-of-the-art microcurrent sculpting.",
      image: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?q=80&w=300&auto=format&fit=crop"
    }
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Are your procedures and injectables FDA approved?",
      answer: "Yes, absolutely. We use premium, genuine FDA-approved products (such as Botox® Cosmetic and Juvéderm®) and medical grade devices. All treatments are performed by fully licensed, certified skin specialists.",
      category: "treatments"
    },
    {
      id: "faq-2",
      question: "What is the expected skin recovery time for a Chemical Peel?",
      answer: "For our botanical peeling treatments, you can expect minor pink flush for 12-24 hours. Minimal and very fine peeling begins about day 3 and finishes by day 5, leaving behind exceptionally bright, smooth, and hydrated skin.",
      category: "recovery"
    },
    {
      id: "faq-3",
      question: "How do I choose the correct monthly treatment plan?",
      answer: "We recommend our popular Premium Plan for persistent, reliable skin quality. Upon booking, we evaluate your face via digital diagnostics, then tailor the monthly treatment allocation perfectly to your goals.",
      category: "pricing"
    }
  ],
  contact: {
    address: "742 Luxe Boulevard, Suite 100, Beverly Hills, CA 90210",
    phone: "+1 (800) 555-LUXE",
    email: "consult@neermalaesthetics.com",
    hours: [
      "Mon - Fri: 9:00 AM - 7:00 PM",
      "Sat: 10:00 AM - 5:00 PM",
      "Sun: Closed (By VIP Request)"
    ],
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.5898863261273!2d-118.402808!3d34.06734!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc0516fc2d9f%3A0xe5a3637e96b349f8!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1716382000000!5m2!1sen!2sus"
  }
};

export function getSavedCMSData(): CMSData {
  const saved = localStorage.getItem("neermala_cms_data");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      return INITIAL_CMS_DATA;
    }
  }
  return INITIAL_CMS_DATA;
}

export function saveCMSData(data: CMSData): void {
  localStorage.setItem("neermala_cms_data", JSON.stringify(data));
}
