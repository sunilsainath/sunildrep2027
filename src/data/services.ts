export interface ServiceItem {
  icon: string;
  tone?: "red";
  title: string;
  text: string;
  label: string;
}

export const SERVICES: ServiceItem[] = [
  {
    icon: "◈",
    title: "Business Website",
    text: "Fast, mobile-first site with your catalogue, prices, WhatsApp chat & Google Maps. Live in 10–14 days.",
    label: "Get a website",
  },
  {
    icon: "▣",
    tone: "red",
    title: "Online Store / Orders",
    text: "Sell on your own store with UPI, COD & WhatsApp ordering. No marketplace commission.",
    label: "Start selling",
  },
  {
    icon: "◍",
    title: "Billing, Stock & CRM",
    text: "2-click GST billing, inventory, dues & customer history — one app your staff can use.",
    label: "Simplify billing",
  },
  {
    icon: "◎",
    tone: "red",
    title: "Google & Local Presence",
    text: "Google Business profile, reviews & Maps SEO so nearby customers find you first.",
    label: "Get found",
  },
  {
    icon: "✉",
    title: "WhatsApp Automation",
    text: "Auto-reply, catalogues, offers & payment links running on autopilot.",
    label: "Automate",
  },
  {
    icon: "▲",
    tone: "red",
    title: "Ads That Convert",
    text: "Google + Instagram ads for shops, clinics & services — every rupee tracked to calls, not just impressions.",
    label: "Grow with ads",
  },
];
