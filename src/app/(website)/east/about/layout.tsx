import type { Metadata } from "next";

// The page itself is a client component, which cannot export metadata.
export const metadata: Metadata = {
  title: "About",
  description:
    "About Raju Molla: PhD researcher at Keele University working on AI, cybersecurity and intrusion detection, with a background in software engineering.",
  alternates: { canonical: "/east/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
