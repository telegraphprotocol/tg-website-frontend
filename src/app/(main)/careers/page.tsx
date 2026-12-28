import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow, Section } from "@/components/landing/redesign/shared";
import { JOBS } from "@/content/careers/jobs";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

const title = "Careers | Telegraph";
const description = "Open roles at Telegraph, the open intelligence marketplace.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title,
    description,
    url: `${baseUrl}/careers`,
    type: "website",
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${baseUrl}/telegraph-social-card.jpg`],
  },
  alternates: {
    canonical: `${baseUrl}/careers`,
  },
};

export default function CareersPage() {
  return (
    <main
      id="main"
      className="text-[var(--tg-fg)] [--tg-fg-dim:#d4d4d4] [--tg-fg-faint:#a8a8a8] [[data-tg-theme=light]_&]:[--tg-fg-dim:#2b2b30] [[data-tg-theme=light]_&]:[--tg-fg-faint:#52525a]"
    >
      <section className="border-b border-[var(--tg-line)] px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto w-full max-w-[1180px]">
          <Eyebrow>Careers</Eyebrow>
          <h1 className="m-0 mt-5 max-w-[900px] text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">
            Work at Telegraph
          </h1>
        </div>
      </section>

      <Section>
        <h2 className="m-0 text-[clamp(22px,2.6vw,32px)] font-normal leading-[1.2]">Open roles</h2>
        <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
          {JOBS.map((job) => (
            <li key={job.slug}>
              <Link
                href={`/careers/${job.slug}`}
                className="block rounded-sm border border-[var(--tg-line)] bg-[var(--tg-surface)] p-6 text-[var(--tg-fg)] no-underline transition-colors hover:border-[var(--tg-line-strong)] md:p-8"
              >
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--tg-fg-faint)]">
                  {job.meta}
                </span>
                <h3 className="m-0 mt-3 text-[clamp(20px,2.2vw,26px)] font-normal leading-[1.2]">{job.title}</h3>
                <p className="m-0 mt-3 max-w-[780px] text-[15px] leading-[1.8] text-[var(--tg-fg-dim)]">{job.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
