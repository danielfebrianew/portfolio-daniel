export interface Project {
  id: string;
  title: string;
  subtitle: string;
  oneLiner: string;
  role: string;
  type: "Contract" | "Internal" | "Freelance";
  tech: string[];
  featured: boolean;
  problem: string;
  solution: string;
  impact: string;
  highlights: string[];
  images?: {
    src: string;
    alt: string;
  }[];
}
