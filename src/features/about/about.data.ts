import { BarChart3, Bot, BrainCircuit, Code2, Eye, Layers, type LucideIcon } from "lucide-react";

// Headline split into colored segments so the typing effect can preserve the
// two-tone styling while revealing one character at a time.
export const headlineSegments = [
  { text: "Hey, I'm ", className: "text-foreground/50" },
  { text: "Akash", className: "text-white" },
  {
    text: " \u2014 I build intelligent software applications that transform complex data into ",
    className: "text-foreground/50",
  },
  {
    text: "faster decisions and smarter automation.",
    className: "text-white",
  },
];

export const highlights: { icon: LucideIcon; label: string }[] = [
  { icon: BrainCircuit, label: "Artificial Intelligence" },
  { icon: Layers, label: "Machine & Deep Learning" },
  { icon: Bot, label: "Generative & Agentic AI" },
  { icon: Eye, label: "Computer Vision" },
  { icon: Code2, label: "Full-Stack Development" },
  { icon: BarChart3, label: "Enterprise Business Solutions" },
];
