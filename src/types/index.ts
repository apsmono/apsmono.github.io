export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface Command {
  id: string;
  text: string;
  intent: string | null;
  created_at: string;
}

export interface Reminder {
  id: string;
  message: string;
  run_at: string;
}

export interface DashboardStats {
  library: {
    profile: number;
    terms: number;
    books: number;
    articles: number;
    thoughts: number;
    references: number;
  };
  integrations: Record<string, boolean>;
}

export type ProjectStatus = "shipped" | "active" | "wip";

export interface Project {
  name: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  /** Omit while the repo is private — avoids a dead link for visitors. */
  sourceUrl?: string;
  icon: string;
  /** Editorial status shown as a badge; last-push date comes live from GitHub. */
  status?: ProjectStatus;
}

/** A project shown on the home page with a real screenshot. */
export interface FeaturedProject {
  name: string;
  summary: string;
  facts: string[];
  /** Path without size or extension; expects `-640`, `-1200` and `-2560` `.webp`. */
  image: string;
  imageAlt: string;
}

/** One line of the simulated Intel Digest run log. */
export interface LogLine {
  source: string;
  message: string;
  /** The line that ends the run early. */
  stop?: boolean;
}

export interface Skill {
  name: string;
  icon: string;
}

export interface Education {
  school: string;
  credential: string;
  period: string;
  detail?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  highlights: string[];
}

export interface Contact {
  label: string;
  value: string;
  href: string;
  icon: string;
}

export interface LibraryEntry {
  id: string;
  title: string;
  section: string;
  category: string;
  status: string;
  type: string;
  tags: string[];
  captured_at: string;
  source_url?: string;
  path: string;
  markdown?: string;
  related?: string[];
}

export interface LibraryListResponse {
  entries: LibraryEntry[];
  total: number;
  page: number;
  per_page: number;
}

export interface LibraryFilters {
  search?: string;
  section?: string;
  tag?: string;
  status?: string;
  source_url?: string;
  page?: number;
  per_page?: number;
}
