import type { Age } from "./components/xp-bar";

export enum Skills {
  Go = "Go",
  TypeScript = "TypeScript",
  React = "React",
  NextJS = "Next.js",
  TanstackStart = "TanStack Start",
  TailwindCSS = "Tailwind CSS",
  ShadcnUI = "Shadcn UI",
  PHP = "PHP",
  Laravel = "Laravel",
  MySQL = "MySQL",
  PostgreSQL = "PostgreSQL",
  SQLite = "SQLite",
  Java = "Java",
  Flutter = "Flutter",
  Android = "Android",
  Gotenberg = "Gotenberg",
  SelfHosted = "Self Hosted",
  CloudflareWorkers = "Cloudflare Workers",
  CloudflarePages = "Cloudflare Pages",
  CloudflareImages = "Cloudflare Images",
  CloudflareR2 = "Cloudflare R2",
}

export const skillColors: Record<Skills, string> = {
  [Skills.Go]: "#00ADD8",
  [Skills.TypeScript]: "#3178C6",
  [Skills.React]: "#61DAFB",
  [Skills.NextJS]: "#000000",
  [Skills.TanstackStart]: "#FF4154",
  [Skills.TailwindCSS]: "#38BDF8",
  [Skills.ShadcnUI]: "#000000",
  [Skills.PHP]: "#777BB4",
  [Skills.Laravel]: "#FF2D20",
  [Skills.MySQL]: "#4479A1",
  [Skills.PostgreSQL]: "#4169E1",
  [Skills.SQLite]: "#003B57",
  [Skills.Java]: "#E76F00",
  [Skills.Flutter]: "#02569B",
  [Skills.Android]: "#3DDC84",
  [Skills.Gotenberg]: "#7C3AED",
  [Skills.SelfHosted]: "#FFFFFF",
  [Skills.CloudflareWorkers]: "#F38020",
  [Skills.CloudflarePages]: "#F38020",
  [Skills.CloudflareImages]: "#F38020",
  [Skills.CloudflareR2]: "#F38020",
};

export type ProjectSection = {
  heading?: string;
  items: string[];
};

export type Project = {
  title: string;
  short_description: string;
  description: string[];
  skills: Skills[];
  sections?: ProjectSection[];
  notes?: string[];
  request_button?: boolean;
  pictures?: string[];
  slug?: string;
  link?: string;
};

export const contributionsApiUrl = "https://contributions.heavenaldrico.workers.dev";

export const age: Age = {
  year: 2003,
  month: 8,
  date: 1,
};

export const projects: Project[] = [
  {
    title: "ERP",
    short_description: "Fully integrated web-based enterprise resource planning system",
    description: [
      "A fully integrated Enterprise Resource Planning system designed for SMEs to streamline their business processes and improve efficiency. It offers flexibility through modular design, allowing businesses to customize the system according to their specific needs.",
      "Many of the needs require integration with other systems, and this ERP system is designed to facilitate that.",
    ],
    skills: [
      Skills.PHP,
      Skills.TypeScript,
      Skills.React,
      Skills.MySQL,
      Skills.Java,
      Skills.Flutter,
      Skills.Android,
      Skills.SelfHosted,
    ],
    sections: [
      {
        heading: "Built-in modules",
        items: [
          "Sales",
          "Purchasing",
          "Inventory",
          "Manufacturing",
          "Human Resources",
          "Accounting",
        ],
      },
      {
        heading: "Features",
        items: [
          "Step by step workflow for each module",
          "Role based access control",
          "Multi currency and multi language support",
          "Historical data tracking and reporting",
          "Database backup and restore",
          "In house framework for rapid development",
        ],
      },
      {
        heading: "Additional integrations",
        items: [
          "Point of Sale",
          "E-Commerce Platforms",
          "Hotel Management Systems",
          "Mobile Applications",
          "Printing Services",
          "Automation Tools",
        ],
      },
      {
        heading: "Customers",
        items: [
          "Situbuleud Hotel",
          "Jaya Abadi Group",
          "The Daun Coffee",
          "CV Anugerah Pusat",
          "Many more!",
        ],
      },
    ],
    notes: ["Private repository"],
    request_button: true,
    slug: "erp",
    pictures: [
      "erp-base-1.png",
      "erp-base-2.png",
      "erp-base-3.png",
      "erp-base-4.png",
      "erp-base-5.png",
      "erp-base-6.png",
      "erp-hms-1.png",
      "erp-hms-2.png",
      "erp-hms-3.png",
      "erp-hms-4.png",
      "erp-hms-5.png",
      "erp-pos-1.png",
      "erp-pos-2.png",
      "erp-pos-3.png",
    ],
  },
  {
    title: "SILAKSA",
    short_description: "Academic and administrative services platform for the Faculty of Law",
    description: [
      "Sistem Layanan Akademik dan Administrasi (SILAKSA) is an online platform designed to streamline administrative services for the Faculty of Law at Universitas Pembangunan Veteran Jawa Timur. The platform is designed to be scalable and adaptable to meet the evolving needs of the organization whether it's for a faculty or a whole university.",
      "It uses gotenberg for document generation, allowing the admin to manage the document templates in DOCX format and generate PDF documents on the fly.",
    ],
    skills: [Skills.Laravel, Skills.React, Skills.PostgreSQL, Skills.Gotenberg, Skills.SelfHosted],
    sections: [
      {
        heading: "Features",
        items: [
          "Organizational structure management",
          "Notification system",
          "DOCX template management and PDF generation",
          "Role based access control",
          "Accessibility for visually impaired users",
        ],
      },
    ],
    notes: ["Private repository"],
    link: "https://silaksa.igsindonesia.org",
    slug: "silaksa",
    pictures: [
      "silaksa-1.png",
      "silaksa-2.png",
      "silaksa-3.png",
      "silaksa-4.png",
      "silaksa-5.png",
      "silaksa-6.png",
    ],
  },
  {
    title: "Permata Regency",
    short_description: "Website for the Permata Regency residential community in Bangkalan",
    description: [
      "A website for Permata Regency, a residential community in Bangkalan, East Java. It features a modern design, responsive layout, and interactive elements to showcase the community's amenities, housing options, and local attractions. The website aims to provide potential residents with all the information they need to make an informed decision about living in Permata Regency.",
    ],
    skills: [
      Skills.TanstackStart,
      Skills.React,
      Skills.ShadcnUI,
      Skills.TailwindCSS,
      Skills.CloudflarePages,
      Skills.CloudflareImages,
    ],
    sections: [
      {
        heading: "Features",
        items: [
          "Interactive property listings with detailed descriptions and images",
          "Virtual tours of available homes and community spaces",
          "Contact forms for inquiries and scheduling visits",
        ],
      },
    ],
    notes: ["Private repository"],
    link: "https://permataregencymdr.com/",
    slug: "permata-regency",
    pictures: [
      "permata-regency-1.png",
      "permata-regency-2.png",
      "permata-regency-3.png",
      "permata-regency-4.png",
      "permata-regency-5.png",
      "permata-regency-6.png",
      "permata-regency-7.png",
    ],
  },
  {
    title: "TOEFL",
    short_description: "Online registration and scoring platform for the English exam",
    description: [
      "An online platform designed to help students register for the english exam at the Language Center of Universitas Pembangunan Veteran Jawa Timur. The platform is designed to be simple and user-friendly, allowing students to easily register for the exam and access their results in just a few clicks.",
    ],
    skills: [Skills.Laravel, Skills.React, Skills.PostgreSQL, Skills.SelfHosted],
    sections: [
      {
        heading: "Features",
        items: [
          "Flood algorithm based scheduling system",
          "Role based access control",
          "Automated email notifications",
          "Automated exam scoring system",
        ],
      },
    ],
    notes: ["Private repository"],
    link: "https://pusatbahasa.igsindonesia.org",
    slug: "toefl",
    pictures: [
      "toefl-1.png",
      "toefl-2.png",
      "toefl-3.png",
      "toefl-4.png",
      "toefl-5.png",
      "toefl-6.png",
      "toefl-7.png",
      "toefl-8.png",
      "toefl-9.png",
      "toefl-10.png",
      "toefl-11.png",
    ],
  },
];
