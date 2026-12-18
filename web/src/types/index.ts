export interface NavItem {
  label: string;
  href: string;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "soil" | "recommendations" | "offline" | "affordable";
}

export interface StepItem {
  number: number;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  type: "photo" | "device";
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}
