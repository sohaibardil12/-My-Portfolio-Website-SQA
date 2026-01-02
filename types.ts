
export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  name: string;
  domain: string;
  tools: string[];
  responsibilities: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Certification {
  name: string;
  issuer: string;
}
