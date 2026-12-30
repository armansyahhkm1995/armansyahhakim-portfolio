export interface CroTeardownSlide {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  rationale: string;
}

export interface CroProject {
  slug: string;
  index: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  outcome: string;
  outcomes?: string[];
  thumbnail: string;
  liveBeforeUrl: string;
  redesignLiveUrl: string;
  role: string;
  teardowns: CroTeardownSlide[];
  keyFixes: {
    area: string;
    beforeIssue: string;
    afterSolution: string;
    rationale: string;
  }[];
}

export const croProjects: CroProject[] = [
  {
    slug: "sadara-teknologi",
    index: "01",
    client: "PT Sadara Teknologi Indonesia",
    sector: "",
    title: "B2B Website Redesign",
    summary:
      "Redesigned the website of an industrial engineering and consulting firm in South Jakarta to remove broken links, missing pages, and a failing contact flow.",
    outcome:
      "Replaced broken service cards, empty pages, and a failing map with a clear consultation flow.",
    outcomes: [
      "Fixed broken service cards and removed dead links and empty pages.",
      "Replaced a desktop-only email button with a simple consultation form.",
      "Turned a one-line project caption into a clear field case study with a photo gallery.",
    ],
    thumbnail: "/images/cro/sadara-hero-thumb.webp",
    liveBeforeUrl: "https://sadarateknologi.com/",
    redesignLiveUrl: "https://sadara-five.vercel.app/",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Hero & Navigation",
        title: "Clearer message and working primary button",
        image: "/images/cro/sadara-teardown-01-hero.webp",
        alt: "Before and after comparison of PT Sadara Teknologi Indonesia hero and navigation",
        rationale:
          "Replaced vague corporate copy and an email-only CTA with a direct headline and a single consultation button, while keeping the transparent navbar style.",
      },
      {
        id: "services-architecture",
        eyebrow: "02 · Services",
        title: "Consistent service cards without dead ends",
        image: "/images/cro/sadara-teardown-02-services.webp",
        alt: "Before and after comparison of Sadara service cards",
        rationale:
          "Fixed missing card thumbnails, dead links, and empty solution pages so every service leads directly to a relevant inquiry form.",
      },
      {
        id: "field-proof",
        eyebrow: "03 · Project Proof",
        title: "A real case study instead of a one-line caption",
        image: "/images/cro/sadara-teardown-03-proof.webp",
        alt: "Before and after comparison of Sadara Rongkong geothermal case study",
        rationale:
          "Expanded the Rongkong geothermal project into a structured overview (challenge, method, deliverables, value) with a photo gallery and FAQ.",
      },
      {
        id: "contact-capture",
        eyebrow: "04 · Contact",
        title: "Working map and simpler inquiry form",
        image: "/images/cro/sadara-teardown-04-contact.webp",
        alt: "Before and after comparison of Sadara contact form and map",
        rationale:
          "Replaced a broken Google Map and generic form with a working Jakarta map, clearer form validation, and direct WhatsApp and email options.",
      },
    ],
    keyFixes: [
      {
        area: "Hero & CTA",
        beforeIssue: "Generic headline and an email link that failed on mobile and webmail.",
        afterSolution: "Clear value proposition and a button leading straight to the consultation form.",
        rationale: "Visitors immediately see what Sadara does and how to reach out.",
      },
      {
        area: "Services",
        beforeIssue: "Blank grey cards, dead links, and three empty footer pages.",
        afterSolution: "Consistent cards linked directly to the matching inquiry topic.",
        rationale: "Prospective clients never hit a dead end while browsing services.",
      },
      {
        area: "Project Proof",
        beforeIssue: "No client logos and only a single caption for the geothermal project.",
        afterSolution: "Structured case study, photo gallery, process steps, and FAQ.",
        rationale: "Shows real field work honestly without making up testimonials.",
      },
      {
        area: "Contact & Map",
        beforeIssue: "Map failed to load and pointed to the wrong country; plain-text contact info.",
        afterSolution: "Working South Quarter Jakarta map with clickable WhatsApp and email links.",
        rationale: "Makes it easy to verify the office and start a conversation.",
      },
    ],
  },
  {
    slug: "catur-elang-perkasa",
    index: "02",
    client: "PT Catur Elang Perkasa",
    sector: "EPC, Construction & O&M",
    title: "Corporate Website Redesign",
    summary:
      "Redesigned a 30-year EPC contractor's website while keeping its original brand and photography—fixing mobile navigation bugs, high-friction contact forms, and an outdated org chart.",
    outcome:
      "Simplified WhatsApp and inquiry flows, fixed mobile navigation, and rebuilt the team structure.",
    outcomes: [
      "Removed the 5-field gate before WhatsApp and unified formal inquiries into one contact page.",
      "Fixed the broken mobile menu and replaced the auto-carousel with a clear static hero.",
      "Rebuilt the team org chart as clean, typo-free, mobile-readable web layout.",
    ],
    thumbnail: "/images/cro/cep-hero-thumb.webp",
    liveBeforeUrl: "https://caturelang.com/",
    redesignLiveUrl: "https://caturelang.vercel.app/",
    role: "Lead Product Designer",
    teardowns: [
      {
        id: "hero-nav",
        eyebrow: "01 · Hero & Mobile Nav",
        title: "Static hero and reliable mobile menu",
        image: "/images/cro/cep-teardown-01-hero.webp",
        alt: "Before and after comparison of PT Catur Elang Perkasa hero and navigation",
        rationale:
          "Replaced the auto-sliding carousel and buggy mobile menu with a clear headline, visible credentials, and a single sticky navbar.",
      },
      {
        id: "services-architecture",
        eyebrow: "02 · Services & Projects",
        title: "Each project links to its own case study",
        image: "/images/cro/cep-teardown-02-services.webp",
        alt: "Before and after comparison of Catur Elang service page and project links",
        rationale:
          "Previously every project card sent users to the same generic page. Now each card opens its own project summary.",
      },
      {
        id: "team-structure-trust",
        eyebrow: "03 · Team Structure",
        title: "Readable, typo-free org chart",
        image: "/images/cro/cep-teardown-03-team.webp",
        alt: "Before and after comparison of PT Catur Elang Perkasa team structure",
        rationale:
          "Replaced a static org chart image that had typos and was unreadable on phones with clean leadership cards and a responsive layout.",
      },
      {
        id: "contact-dual-speed",
        eyebrow: "04 · Contact",
        title: "Direct WhatsApp and one clean inquiry page",
        image: "/images/cro/cep-teardown-04-contact.webp",
        alt: "Before and after comparison of Catur Elang contact page",
        rationale:
          "Removed the form gate in front of WhatsApp so quick chats open in one tap, while formal inquiries and company profile requests share one contact page.",
      },
    ],
    keyFixes: [
      {
        area: "Hero & Navigation",
        beforeIssue: "Auto-carousel without a main heading and a broken mobile menu.",
        afterSolution: "Static hero with key numbers and a single working navbar.",
        rationale: "Keeps navigation usable on phones and makes the offering clear right away.",
      },
      {
        area: "Services & Projects",
        beforeIssue: "Every project card linked to the same generic list page.",
        afterSolution: "Dedicated project pages plus a cleaner internal careers flow.",
        rationale: "Users find the exact project details they clicked for.",
      },
      {
        area: "Team Structure",
        beforeIssue: "Static image with typos, silhouettes, and text too small on mobile.",
        afterSolution: "Leadership cards and a responsive, typo-free org chart.",
        rationale: "Better reflects the credibility expected of a national EPC contractor.",
      },
      {
        area: "Contact Flow",
        beforeIssue: "5-field form blocked WhatsApp chats, with no visible email address.",
        afterSolution: "One-tap WhatsApp button and a unified contact page for formal requests.",
        rationale: "Matches how buyers actually reach out on mobile and desktop.",
      },
    ],
  },
];

export function getCroProjectBySlug(slug: string): CroProject | undefined {
  return croProjects.find((project) => project.slug === slug);
}
