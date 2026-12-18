import type { FeatureItem, FooterColumn, NavItem, StepItem } from "../types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Contact", href: "#contact" },
];

export const FEATURES: FeatureItem[] = [
  {
    id: "soil-analysis",
    title: "Soil Analysis",
    description: "Measure key soil nutrients",
    icon: "soil",
  },
  {
    id: "smart-recommendations",
    title: "Smart Recommendations",
    description: "Get the best crop options",
    icon: "recommendations",
  },
  {
    id: "works-offline",
    title: "Works Offline",
    description: "No internet needed",
    icon: "offline",
  },
  {
    id: "affordable-portable",
    title: "Affordable & Portable",
    description: "For every farmer",
    icon: "affordable",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: 1,
    title: "Test Your Soil",
    description: "Use the device to measure soil parameters.",
    image: "/images/step-test-soil.jpg",
    imageAlt: "Farmer hand inserting the SeedSage stainless-steel probe into soil",
    type: "photo",
  },
  {
    number: 2,
    title: "Get Recommendations",
    description: "View the top 3 suitable crops on the screen.",
    imageAlt: "SeedSage handheld screen showing Top 3 Crops: Maize, Wheat, and Teff",
    type: "device",
  },
  {
    number: 3,
    title: "Grow Better",
    description: "Make informed decisions and increase your yield.",
    image: "/images/step-grow-better.jpg",
    imageAlt: "Healthy green crops growing under golden morning sunlight",
    type: "photo",
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: "Navigation",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
    ],
  },
  {
    heading: "Capabilities",
    links: [
      { label: "Soil Analysis", href: "#features" },
      { label: "Crop Recommendations", href: "#how-it-works" },
      { label: "Offline Field Mode", href: "#features" },
      { label: "Portable Hardware", href: "#features" },
    ],
  },
];
