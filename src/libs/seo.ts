export const SITE_URL = "https://www.rajumolla.com";

export const personSchema = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Raju Molla",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/raju_molla_img.jpg`,
  jobTitle: "PhD Researcher in Computer Science",
  affiliation: { "@type": "CollegeOrUniversity", name: "Keele University" },
  knowsAbout: ["AI safety", "Agentic AI", "Cybersecurity", "Intrusion detection", "Explainable AI"],
  sameAs: [
    "https://www.linkedin.com/in/raju-molla-7574bb193/",
    "https://github.com/raju-molla",
    "https://scholar.google.co.uk/citations?user=dXT2AXIAAAAJ&hl=en",
    "https://www.researchgate.net/profile/Raju-Molla-2",
  ],
};
