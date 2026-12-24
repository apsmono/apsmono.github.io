import React from "react";
import {
  // Project & Skill Icons
  BarChart3,
  GraduationCap,
  Brain,
  Layers,
  Heart,
  LayoutDashboard,
  Landmark,
  CalendarDays,
  Bug,
  Atom,
  Smartphone,
  FileType,
  Globe,
  Wind,
  Flame,
  Cloud,
  Hexagon,
  Code2,
  Bot,
  Cpu,
  FlaskConical,
  Zap,
  Container,
  GitBranch,
  Terminal,
  Database,
  // Contact Icons
  Mail,
  Github,
  Linkedin,
  Instagram,
  AtSign,
  Facebook,
  // Fallback
  Circle,
} from "lucide-react";

export type IconComponent = React.ComponentType<{ size?: number; className?: string }>;

const iconRegistry: Record<string, IconComponent> = {
  // Projects
  BarChart3,
  GraduationCap,
  Brain,
  Layers,
  Heart,
  LayoutDashboard,
  Landmark,
  CalendarDays,
  Bug,
  // Skills
  Atom,
  Smartphone,
  FileType,
  Globe,
  Wind,
  Flame,
  Cloud,
  Hexagon,
  Code2,
  Bot,
  Cpu,
  FlaskConical,
  Zap,
  Container,
  GitBranch,
  Terminal,
  Database,
  // Contacts
  Mail,
  Github,
  Linkedin,
  Instagram,
  AtSign,
  Facebook,
  // Generic
  Circle,
};

export function getIcon(name: string): IconComponent {
  return iconRegistry[name] || Circle;
}
