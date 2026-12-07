export interface LocationData {
  slug: string;
  city: string;
  region: string;
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  areasTitle: string;
  areas: string[];
  points: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
}

export const LOCATIONS: Record<"hyderabad" | "karimnagar", LocationData> = {
  hyderabad: {
    slug: "website-design-hyderabad",
    city: "Hyderabad",
    region: "Telangana",
    h1: "Best website makers in Hyderabad",
    intro:
      "DREP Software Solutions is a website design and digitalization studio based in Karimnagar, working with businesses across Hyderabad. We build the website, online store, GST billing and Google presence that make a local business easy to find — and easy to buy from.",
    metaTitle: "Best Website Makers in Hyderabad | DREP Software Solutions",
    metaDescription:
      "Looking for the best website makers in Hyderabad? DREP builds fast, mobile-first websites, online stores and billing for Hyderabad businesses. Plans from ₹24,999.",
    areasTitle: "Areas we serve in Hyderabad",
    areas: [
      "Banjara Hills",
      "Jubilee Hills",
      "Gachibowli",
      "HITEC City",
      "Madhapur",
      "Kondapur",
      "Secunderabad",
      "Begumpet",
      "Kukatpally",
    ],
    points: [
      {
        title: "Built for Hyderabad customers",
        text: "Mobile-first pages, Google Maps, local SEO and WhatsApp chat — so nearby customers find you and start a conversation.",
      },
      {
        title: "One team for the full setup",
        text: "Website, online store, GST billing, stock and CRM from one team. No juggling five vendors for one business.",
      },
      {
        title: "Fixed quote, 14-day launch",
        text: "A clear one-page plan and fixed pricing before we start. Launch plans begin at ₹24,999 with no hidden lock-ins.",
      },
    ],
    faqs: [
      {
        q: "Do you have an office in Hyderabad?",
        a: "Our studio is in Karimnagar. We work with Hyderabad clients remotely and visit by appointment for audits, training and launches.",
      },
      {
        q: "How much does a website cost in Hyderabad?",
        a: "Launch starts at ₹24,999, Growth at ₹49,999, and larger custom builds are quoted after a free audit call. EMI is available.",
      },
      {
        q: "Can you help my Hyderabad business rank on Google?",
        a: "Yes. We set up your Google Business profile, local SEO, reviews and Maps presence, then add ads when you are ready.",
      },
      {
        q: "How long does the build take?",
        a: "10–14 days for a Launch website and 18–21 days for the full Growth setup with store, billing and automation.",
      },
    ],
  },
  karimnagar: {
    slug: "website-design-karimnagar",
    city: "Karimnagar",
    region: "Telangana",
    h1: "Best website makers in Karimnagar",
    intro:
      "DREP Software Solutions is based in Karimnagar and builds websites, online stores and billing systems for local businesses. From Kothirampur shops to institutes and manufacturers across Telangana, we handle the tech so you can run the business.",
    metaTitle: "Best Website Makers in Karimnagar | DREP Software Solutions",
    metaDescription:
      "DREP Software Solutions — website makers based in Karimnagar. Websites, online stores, GST billing and Google growth for local businesses. Plans from ₹24,999.",
    areasTitle: "Areas we serve around Karimnagar",
    areas: [
      "Kothirampur",
      "Bhagathnagar",
      "Mankammathota",
      "Vidyanagar",
      "Mukarampura",
      "Jyothinagar",
      "Ramnagar",
      "NTR Nagar",
      "Mancherial",
      "Ramagundam",
    ],
    points: [
      {
        title: "Local, face to face",
        text: "Based in Karimnagar — meet the team, see a demo and train your staff in person. Support stays on WhatsApp after launch.",
      },
      {
        title: "Everything digital, in one place",
        text: "Website, online store, GST billing, stock, Google profile and WhatsApp automation, built to work together.",
      },
      {
        title: "Designed to grow with you",
        text: "Start with a Launch site from ₹24,999 and add a store, billing or ads when the business is ready — no re-build.",
      },
    ],
    faqs: [
      {
        q: "Where are you based?",
        a: "Karimnagar, Telangana. Our team is local, so you can meet us, see a demo and get staff training without travelling.",
      },
      {
        q: "Do you work outside Karimnagar?",
        a: "Yes — we work across Telangana, the rest of India and with businesses worldwide, all remotely and on WhatsApp.",
      },
      {
        q: "How much does a website cost in Karimnagar?",
        a: "Launch starts at ₹24,999, Growth at ₹49,999, and custom builds are quoted after a free audit call. EMI is available.",
      },
      {
        q: "Can you visit our shop?",
        a: "Yes. For Karimnagar businesses we can visit by appointment for the audit, photos and staff training.",
      },
    ],
  },
};
