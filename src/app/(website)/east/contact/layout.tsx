import type { Metadata } from "next";

// The page itself is a client component, which cannot export metadata.
export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Raju Molla about research, collaboration or software projects.",
  alternates: { canonical: "/east/contact" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
