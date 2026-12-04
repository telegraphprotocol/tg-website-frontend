// Recorded example requests, shown in the demo section
export type Demo = {
  label: string;
  channel: string;
  question: string;
  // The full test request; absent for application examples
  prompt?: string;
  title: string;
  // Verdict is a rejection (shown in red)
  red: boolean;
  detail: string;
  providers: [string, string][];
  metrics: string;
  limit: string;
  url?: string;
  evidence?: string;
};

export const DEMOS: Demo[] = [
  {
    label: "Transaction risk",
    channel: "Anjoman · testnet",
    question:
      "Should we credit this incoming Ethereum deposit? Check the sender, sanctions exposure and the value of the sender’s ETH holdings against our policy.",
    prompt:
      "Our exchange received a deposit linked to Ethereum transaction 0xc28fad5e8d5e0ce6a2eaf67b6687be5d58113e16be590824d6cfa1a94467d0b7. Look up the transaction and find the sender address. Then run a fraud and sanctions risk check on that sender address (OFAC's sanctioned crypto-address list and links to known hacks), check the sender's current ETH balance, and get the current ETH price in USD. Work out the USD value of that balance yourself. Our policy: accept the deposit unless a screen finds the sender on a sanctions list or linked to a known hack; if one does, freeze the deposit and report it. A screen that finds no match counts as clear, even if it used a recent snapshot. Start your answer with one word, ACCEPT or FREEZE, then one line per check saying what was found and which provider found it.",
    title: "FREEZE · sanctions match",
    red: true,
    detail:
      "The sender’s address matched OFAC’s listing for Lazarus Group (entry 27307). The assessment also returned the sender’s ETH balance and its value in US dollars.",
    providers: [
      ["Transaction & sender", "PREFLIGHT Infrastructure Signals"],
      ["Fraud & sanctions", "RiskWire Fraud Detection"],
      ["Wallet balance", "ChainWire Wallet Balance"],
      ["ETH price", "Argus Strike Order Book Price"],
    ],
    metrics:
      "2 of 2 tests correct and complete · 4–5 paid answers · $0.04–$0.05 in test USDC",
    limit:
      "1 Dec 2026 · Sanctions screening used a historical snapshot after a live refresh failed.",
  },
  {
    label: "Fraud & scams",
    channel: "Anjoman · testnet",
    question:
      "Is this message asking a customer for their wallet recovery phrase a scam?",
    prompt:
      "A customer forwarded us this text message: \"imToken: your wallet will be frozen in 24 hours. Verify your recovery phrase now at https://imttokenn.cc/ to keep your funds.\" Check the link https://imttokenn.cc/ with a URL scanner, check it for phishing or fraud, and check the domain imttokenn.cc with threat intelligence. Our rule: tell the customer it is a scam if any check flags the link or domain; a check that finds nothing counts as clean. Start your answer with SCAM or SAFE, then what the customer should do, and one line per check saying what was found and which provider found it.",
    title: "SCAM · malicious domain",
    red: true,
    detail:
      "Both specialists flagged the link. The assessment advised the customer not to open it or share their recovery phrase.",
    providers: [
      ["URL safety", "Counterproof URL Safety"],
      ["Domain threat intelligence", "DataWire Threat Intelligence"],
    ],
    metrics:
      "2 of 2 tests correct and complete · 2 paid answers · $0.02 in test USDC",
    limit:
      "1 Dec 2026 · Threat intelligence changes over time. Run a new check for current results.",
  },
  {
    label: "Business verification",
    channel: "Anjoman · testnet",
    question:
      "Should we onboard Siemens AG? Check its legal identity, sanctions exposure and website security against our policy.",
    prompt:
      "We are onboarding Siemens AG (LEI W38RGI023J3WT1HWRP32, registered in Germany) as a new supplier. Its website is https://www.siemens.com. Look up LEI W38RGI023J3WT1HWRP32 in the corporate registry (legal name and status), screen the legal name it returns against sanctions lists, check the TLS certificate of www.siemens.com, and check https://www.siemens.com with a URL scanner. Our policy: onboard when the company is active in the corporate registry, no screen finds it on a sanctions list, its website has a valid TLS certificate, and no scanner flags the website as malicious; otherwise reject. A screen or scanner that finds no match counts as clear, even if it used a recent snapshot of the list or did not cover every list. Start your answer with one word, ONBOARD or REJECT, then one line per check saying what was found and which provider found it.",
    title: "ONBOARD · test policy met",
    red: false,
    detail:
      "The registry confirmed that the company was active, the OFAC screen found no match, the TLS certificate was valid and the URL scanner found no known threat listings.",
    providers: [
      ["Corporate registry", "TxLens"],
      ["Sanctions screen", "ChainSight"],
      ["TLS certificate", "NetWire SSL Verification"],
      ["URL safety", "Counterproof URL Safety"],
    ],
    metrics:
      "3 of 3 tests correct after follow-up where required · 4–5 paid answers · $0.04–$0.05 in test USDC",
    limit:
      "1 Dec 2026 · One run required policy clarification. The sanctions check covered OFAC; coverage of EU, UN and German sanctions lists was unconfirmed.",
  },
  {
    label: "Trade profitability",
    channel: "Northstar · application built on Telegraph",
    question:
      "What will it cost to import cotton T-shirts from Vietnam to New York, and how will import duties affect the order’s profit margin?",
    title: "$1,741 in overlooked import duty",
    red: false,
    detail:
      "Northstar identified $1,741 in import duties missing from the buyer’s estimate, based on a US duty rate of 16.5%. The app combines exchange rates, port congestion data, supplier checks and tariff data to help buyers calculate costs and margins.",
    providers: [
      ["Exchange rates", "Telegraph FX providers"],
      ["Port congestion", "Quay"],
      ["Supplier screening", "Telegraph registry & sanctions providers"],
      ["Tariff data", "USITC (external source)"],
    ],
    metrics:
      "Builder-reported example · approximately $0.05 spent on Telegraph intelligence per check",
    limit:
      "1 Dec 2026 · The builder reported this application workflow and illustrative cost calculation. Provider names and costs for this run have not been independently verified.",
    url: "https://northstar.16-192-237-212.sslip.io",
    evidence:
      "https://github.com/imprint-hash/northstar/blob/main/docs/before-you-order.json",
  },
];
