import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Eyebrow, Section } from "@/components/landing/redesign/shared";
import { JOBS } from "@/content/careers/jobs";
import { ApplicationForm } from "./application-form";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return JOBS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = JOBS.find((j) => j.slug === slug);
  if (!job) return {};
  const title = `${job.title} | Telegraph Careers`;
  const url = `${baseUrl}/careers/${job.slug}`;
  const images = [`${baseUrl}/telegraph-social-card.jpg`];
  return {
    title: { absolute: title },
    description: job.summary,
    openGraph: { title, description: job.summary, url, type: "website", images },
    twitter: { card: "summary_large_image", title, description: job.summary, images },
    alternates: { canonical: url },
  };
}

const h2 = "m-0 text-[clamp(22px,2.6vw,32px)] font-normal leading-[1.2]";
const body = "text-[15px] leading-[1.8] text-[var(--tg-fg-dim)] md:text-[16px]";

export default async function JobPage({ params }: Props) {
  const { slug } = await params;
  const job = JOBS.find((j) => j.slug === slug);
  if (!job) notFound();

  return (
    <main
      id="main"
      className="text-[var(--tg-fg)] [--tg-fg-dim:#d4d4d4] [--tg-fg-faint:#a8a8a8] [[data-tg-theme=light]_&]:[--tg-fg-dim:#2b2b30] [[data-tg-theme=light]_&]:[--tg-fg-faint:#52525a]"
    >
      <section className="border-b border-[var(--tg-line)] px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto w-full max-w-[1180px]">
          <Link href="/careers" className="mb-8 inline-block text-[14px] text-[var(--tg-fg-dim)] no-underline hover:text-[var(--tg-fg)]">
            ← All roles
          </Link>
          <Eyebrow>{job.meta}</Eyebrow>
          <h1 className="m-0 mt-5 max-w-[900px] text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">
            {job.title}
          </h1>
          <div className={`mt-8 flex max-w-[860px] flex-col gap-5 ${body}`}>
            {job.intro.map((text) => (
              <p key={text} className="m-0">{text}</p>
            ))}
          </div>
        </div>
      </section>

      {job.sections.map((section) => (
        <Section key={section.heading} className="!py-14 md:!py-20">
          <h2 className={h2}>{section.heading}</h2>
          <div className={`mt-6 flex max-w-[860px] flex-col gap-5 ${body}`}>
            {section.paragraphs?.map((text) => (
              <p key={text} className="m-0">{text}</p>
            ))}
            {section.items && (
              <ul className="m-0 flex list-disc flex-col gap-3 pl-5">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.links && (
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[14px]">
                {section.links.map(([text, href]) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--tg-fg-dim)] underline underline-offset-4 hover:text-[var(--tg-fg)]"
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Section>
      ))}

      <Section id="apply" className="!py-14 md:!py-20">
        <h2 className={h2}>How to apply</h2>
        <p className={`m-0 mt-6 max-w-[860px] ${body}`}>{job.howToApply}</p>
        <ApplicationForm slug={job.slug} />
      </Section>
    </main>
  );
}
