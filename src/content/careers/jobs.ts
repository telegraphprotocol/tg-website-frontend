export type Job = {
  slug: string;
  title: string;
  meta: string;
  summary: string;
  intro: string[];
  sections: { heading: string; paragraphs?: string[]; items?: string[]; links?: [string, string][] }[];
  howToApply: string;
};

export const JOBS: Job[] = [
  {
    slug: "developer-relations-lead",
    title: "Developer Relations Lead",
    meta: "Remote · Immediate start · Equity opportunity",
    summary:
      "We're looking for someone who is actively involved in the AI agent space, knows what developers are building and enjoys working with them.",
    intro: [
      "We're looking for someone who is actively involved in the AI agent space, knows what developers are building and enjoys working with them.",
      "Telegraph is an open intelligence marketplace where developers, applications and agents can access independently tested and ranked models, APIs, datasets and tools through a single integration.",
      "Through our Large Intelligence System (LIS), Telegraph also brings these capabilities together to fulfil complex objectives without developers having to find, integrate and manage individual providers.",
      "Your main job will be to find developers building agents and applications, reach out to them directly, offer them free credits to get started and help them integrate.",
      "You'll also find out what intelligence they need and bring in providers and evaluators who can meet those needs.",
      "You'll work directly with our founders and engineering team, with the freedom to pursue new opportunities and build Telegraph's developer relations function from the ground up.",
    ],
    sections: [
      {
        heading: "What you'll do",
        items: [
          "Find and reach out to agent developers, AI startups and agentic platforms.",
          "Offer free trials and help developers integrate Telegraph through MCP and APIs.",
          "Build practical examples and integrations that show developers how Telegraph can help with what they're building.",
          "Help developers move their existing intelligence workloads to Telegraph.",
          "Stay in touch with developers after onboarding and help them move from testing to paid usage.",
          "Find and onboard intelligence providers and evaluators based on what developers need.",
          "Build relationships with developers across communities, open-source projects and hackathons.",
          "Keep track of working integrations, recurring usage and paying customers.",
          "Work with our engineering team to resolve issues developers face.",
        ],
      },
      {
        heading: "Who we're looking for",
        items: [
          "Someone who is already building, experimenting and actively participating in the AI agent ecosystem.",
          "A good technical understanding of agents, MCP, APIs and AI models.",
          "Someone who can write code, build integrations and help other developers.",
          "Strong communication skills and confidence in reaching out to people directly.",
          "Someone who takes initiative: a real leader that can work autonomously.",
          "Having an existing network of developers or experience growing a developer product is a big plus.",
          "We're more interested in what you've built, what you've achieved and what you can do than how many years of experience you have.",
        ],
      },
      {
        heading: "About Telegraph",
        paragraphs: [
          "In our standalone benchmark of 299 requests, Telegraph achieved 82.9% fulfilment, compared with 27.4% for the highest-performing standalone model tested.",
        ],
        links: [
          ["Specialist Report", "https://telegraphprotocol.com/specialist-advantage"],
          ["Website", "https://telegraphprotocol.com"],
          ["Product", "https://anjoman.ai"],
          ["GitHub", "https://github.com/telegraphprotocol"],
        ],
      },
    ],
    howToApply:
      "Tell us a little about yourself, share something you've built, and tell us which developers or platforms you'd reach out to first and why.",
  },
];
