import type { Metadata } from "next";

// The page itself is a client component, which cannot export metadata.
export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected research and software projects by Raju Molla, across cybersecurity, AI and full-stack engineering.",
  alternates: { canonical: "/east/projects" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
