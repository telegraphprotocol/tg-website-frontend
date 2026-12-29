// Facts checked December 2026. Check the sources again before changing a claim.
// Telegraph: telegraph-docs (introduction, protocol/how-it-works, using/inference-paths, using/api-keys)

export type Alternative = {
  slug: string;
  name: string;
  summary: string;
  // [topic, competitor, Telegraph]
  rows: [string, string, string][];
  chooseThem: string[];
  chooseTelegraph: string[];
};

const telegraph = {
  what: "The marketplace for the world's intelligence. Providers (miners) supply models, APIs, data and tools for defined tasks called Intents.",
  chosen: "Providers are ranked per Intent on measured performance. Send a request and a ranked provider delivers the Signal, or name the provider yourself.",
  pay: "Per request in USDC, from an Anjoman balance with an API key, or from your own wallet. Telegraph is on testnet today, using test USDC.",
  proof: "Each paid request returns a signal_hash that commits to the request and the response. Validators sign the ranking state, which is finalized on chain.",
};

const chooseTelegraph = [
  "You want the provider chosen by measured performance on the task, not by name.",
  "You need more than language models, such as live data, APIs and specialist tools.",
  "You want a hash you can check for each paid request.",
];

const rows = (what: string, chosen: string, pay: string, proof: string): Alternative["rows"] => [
  ["What it does", what, telegraph.what],
  ["How providers are chosen", chosen, telegraph.chosen],
  ["How you pay", pay, telegraph.pay],
  ["What proof you get", proof, telegraph.proof],
];

export const ALTERNATIVES: Alternative[] = [
  {
    // https://openrouter.ai/docs/faq, /pricing, /docs/guides/routing/provider-selection
    slug: "openrouter",
    name: "OpenRouter",
    summary: "OpenRouter gives one API for many language models. Telegraph ranks providers for each task on measured performance, including data and tools.",
    rows: rows(
      "One API for hundreds of language models from many providers.",
      "By default it weighs price, speed and reliability across providers of a model. You can set the order, filter providers or sort them.",
      "Prepaid credits by card, AliPay or USDC. Inference is at the provider's list price, with a platform fee on credit purchases.",
      "Request details such as model and token counts in your activity log. Prompts and completions are not logged by default.",
    ),
    chooseThem: [
      "You want a very large catalog of language models behind one API.",
      "You want automatic fallback to another provider of the same model.",
      "You need controls such as zero data retention or in-region processing.",
    ],
    chooseTelegraph,
  },
  {
    // https://bittensor.com/docs, https://bittensor.com/docs/concepts/network
    slug: "bittensor",
    name: "Bittensor",
    summary: "Bittensor is a network of independent subnets. Telegraph is a marketplace where you send one request and pay for it in USDC.",
    rows: rows(
      "An open network where independent subnets produce digital commodities such as compute, inference, storage and prediction.",
      "Validators on each subnet score its miners. The core documentation does not describe one common way to choose a provider for a user request.",
      "Participants are paid in TAO. The core documentation does not describe one network-wide way to pay per request.",
      "The chain records who takes part and how validators agree on performance.",
    ),
    chooseThem: [
      "You want to run or take part in a subnet.",
      "You want to work directly with a specific subnet and its own tools.",
      "You want to build on the TAO network itself.",
    ],
    chooseTelegraph,
  },
  {
    // https://docs.venice.ai/overview/about-venice, /pricing, /privacy, /guides/features/tee-e2ee-models
    slug: "venice",
    name: "Venice",
    summary: "Venice focuses on private AI with an OpenAI-compatible API. Telegraph focuses on ranking providers for each task on measured performance.",
    rows: rows(
      "Private AI apps and an OpenAI-compatible API for text, image, video and audio.",
      "You pick the model by its ID.",
      "Per use, with credits bought by card or crypto, with staked DIEM, or in USDC through x402 with no account.",
      "Supported text models offer hardware attestation and signed responses. For normal requests, prompts and responses are not stored.",
    ),
    chooseThem: [
      "Privacy is your first priority, including end-to-end encrypted text models.",
      "You want to pick the exact model yourself.",
      "You want text, image, video and audio from one API.",
    ],
    chooseTelegraph,
  },
];
