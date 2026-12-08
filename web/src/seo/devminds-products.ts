/**
 * Single source of truth for the DevMinds product family, synced by hand from
 * the DevMinds brand kit (products.json; order is fixed by the kit). It is
 * static on purpose: the footer must never depend on a network request.
 * Logo widths are the kit's intrinsic widths of the 32px-tall SVGs in
 * /brand/products, rounded for the width/height attributes that prevent CLS.
 */
export type ProductSlug =
  | "portfolio"
  | "noor"
  | "ourworks"
  | "marketplace"
  | "jobs"
  | "notes"
  | "budget-manager"
  | "date-converter"
  | "restaurant-maps"
  | "ai-meta-cleaner"
  | "kinetic"
  | "freelanceos"
  | "viralmatrix"
  | "careerforge"
  | "talabat"
  | "calc";

export type LogoVariant = "light" | "dark" | "icon-light" | "icon-dark";

export interface DevmindsProduct {
  slug: ProductSlug;
  name: string;
  url: string;
  /** Short card descriptor (one line). */
  descriptor: string;
  /** Longer description for structured data. */
  description: string;
  /** schema.org applicationCategory; null for non-app sites. */
  category: string | null;
  logoWidths: Record<LogoVariant, number>;
}

export const LOGO_HEIGHT = 32;

export const DEVMINDS_PRODUCTS: readonly DevmindsProduct[] = [
  { slug: "portfolio", name: "DevMinds Portfolio & CMS", url: "https://devminds.net/", descriptor: "Digital product studio", description: "Noorullah Azizi's DevMinds portfolio (v1/v2/v3) with its headless CMS.", category: null, logoWidths: { light: 98, dark: 116, "icon-light": 38, "icon-dark": 38 } },
  { slug: "noor", name: "Noor — Senior Software Engineer", url: "https://noor.devminds.net/", descriptor: "3D engineering portfolio", description: "Senior software engineer and system architect portfolio with 3D, case studies and motion.", category: null, logoWidths: { light: 129, dark: 163, "icon-light": 34, "icon-dark": 34 } },
  { slug: "ourworks", name: "DevMinds Works", url: "https://ourworks.devminds.net/", descriptor: "Case studies & shipped work", description: "Showcase of DevMinds projects: web platforms, mobile apps and products.", category: "WebApplication", logoWidths: { light: 320, dark: 297, "icon-light": 29, "icon-dark": 27 } },
  { slug: "marketplace", name: "DevMinds Marketplace", url: "https://marketplace.devminds.net/", descriptor: "Buy, sell & rent online", description: "Buy, sell and rent across Afghanistan with moderated listings, search and notifications.", category: "ShoppingApplication", logoWidths: { light: 128, dark: 205, "icon-light": 30, "icon-dark": 29 } },
  { slug: "jobs", name: "DevMinds Jobs", url: "https://jobs.devminds.net/", descriptor: "Jobs, companies & hiring", description: "Kaaryabi jobs platform: search jobs, explore companies and hire professional services.", category: "BusinessApplication", logoWidths: { light: 129, dark: 162, "icon-light": 39, "icon-dark": 38 } },
  { slug: "notes", name: "DevMinds Notes", url: "https://notes.devminds.net/", descriptor: "Free note-taking app", description: "Free online note taking with rich text, tags, favorites, instant search and sync.", category: "ProductivityApplication", logoWidths: { light: 131, dark: 170, "icon-light": 36, "icon-dark": 36 } },
  { slug: "budget-manager", name: "DevMinds Budget App", url: "https://budget-manager.devminds.net/", descriptor: "Budget planning & tracking", description: "Free budget planner: allocate a budget across categories, log expenses and track utilization.", category: "FinanceApplication", logoWidths: { light: 414, dark: 383, "icon-light": 29, "icon-dark": 27 } },
  { slug: "date-converter", name: "DevMinds Date Converter", url: "https://date-converter.devminds.net/", descriptor: "Every calendar, one moment.", description: "Convert between Gregorian, Solar Hijri, Islamic Hijri and Chinese lunar calendars.", category: "UtilitiesApplication", logoWidths: { light: 401, dark: 372, "icon-light": 32, "icon-dark": 32 } },
  { slug: "restaurant-maps", name: "Restaurant Maps", url: "https://resturant-maps.devminds.net/", descriptor: "Find restaurants on a map", description: "Discover restaurants, menus and services nearby with reviews and Google Maps directions.", category: "TravelApplication", logoWidths: { light: 410, dark: 381, "icon-light": 26, "icon-dark": 26 } },
  { slug: "ai-meta-cleaner", name: "AI Meta Cleaner", url: "https://ai-meta-cleaner.devminds.net/", descriptor: "Image metadata scrubber", description: "100% client-side inspector and remover for EXIF, XMP, IPTC, C2PA and AI prompt metadata.", category: "SecurityApplication", logoWidths: { light: 148, dark: 227, "icon-light": 32, "icon-dark": 32 } },
  { slug: "kinetic", name: "KineticAI", url: "https://kinetic.devminds.net/", descriptor: "AI fitness & form coach", description: "AI fitness coach: workout split generator, multimodal meal scans and real-time form coaching.", category: "HealthApplication", logoWidths: { light: 127, dark: 183, "icon-light": 28, "icon-dark": 28 } },
  { slug: "freelanceos", name: "FreelanceOS", url: "https://freelanceos.devminds.net/", descriptor: "Contracts, receipts & scope", description: "AI freelancer workspace: contract generator, receipt OCR and scope-creep shield.", category: "BusinessApplication", logoWidths: { light: 129, dark: 206, "icon-light": 25, "icon-dark": 25 } },
  { slug: "viralmatrix", name: "ViralMatrix AI", url: "https://viralmatrix.devminds.net/", descriptor: "Videos to vertical shorts", description: "Turn long-form videos into viral hooks, threads and 9:16 vertical shorts.", category: "MultimediaApplication", logoWidths: { light: 129, dark: 195, "icon-light": 32, "icon-dark": 32 } },
  { slug: "careerforge", name: "CareerForge AI", url: "https://careerforge.devminds.net/", descriptor: "AI resume builder", description: "Executive resume builder with ATS keyword optimization and a job application copilot.", category: "BusinessApplication", logoWidths: { light: 131, dark: 208, "icon-light": 34, "icon-dark": 34 } },
  { slug: "talabat", name: "Talabat Clone", url: "https://talabatclone.vercel.app/", descriptor: "Food delivery UI demo", description: "Food delivery UI inspired by Talabat with runtime themes, restaurants and menus.", category: "ShoppingApplication", logoWidths: { light: 138, dark: 215, "icon-light": 40, "icon-dark": 40 } },
  { slug: "calc", name: "Basic Calculator", url: "https://calc-seven-rho.vercel.app/", descriptor: "Simple online calculator", description: "Fast, accessible basic calculator with light and dark themes.", category: "UtilitiesApplication", logoWidths: { light: 127, dark: 190, "icon-light": 27, "icon-dark": 27 } },
];

export function productLogoSrc(slug: ProductSlug, variant: LogoVariant): string {
  return `/brand/products/${slug}-${variant}.svg`;
}
