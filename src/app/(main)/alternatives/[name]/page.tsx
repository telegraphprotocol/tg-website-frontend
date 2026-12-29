import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaButton } from "@/components/landing/cta-button";
import { Eyebrow, Section } from "@/components/landing/redesign/shared";
import { ALTERNATIVES } from "@/content/alternatives/pages";

const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://telegraphprotocol.com";

type Props = { params: Promise<{ name: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ALTERNATIVES.map(({ slug }) => ({ name: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const page = ALTERNATIVES.find((a) => a.slug === name);
  if (!page) return {};
  const title = `${page.name} alternative: Telegraph vs ${page.name} | Telegraph`;
  const url = `${baseUrl}/alternatives/${page.slug}`;
  const images = [`${baseUrl}/telegraph-social-card.jpg`];
  return {
    title: { absolute: title },
    description: page.summary,
    openGraph: { title, description: page.summary, url, type: "website", images },
    twitter: { card: "summary_large_image", title, description: page.summary, images },
    alternates: { canonical: url },
  };
}

const h2 = "m-0 text-[clamp(22px,2.6vw,32px)] font-normal leading-[1.2]";
const body = "text-[15px] leading-[1.8] text-[var(--tg-fg-dim)] md:text-[16px]";
const cell = "border border-[var(--tg-line)] p-4 text-left align-top";
const outlineBtn =
  "inline-flex items-center whitespace-nowrap rounded-sm border border-[var(--tg-line-strong)] px-[18px] py-[11px] text-[14px] font-medium leading-none text-[var(--tg-fg)] no-underline transition-colors hover:bg-[var(--tg-line)]";

export default async function AlternativePage({ params }: Props) {
  const { name } = await params;
  const page = ALTERNATIVES.find((a) => a.slug === name);
  if (!page) notFound();

  const choices = [
    [page.name, page.chooseThem],
    ["Telegraph", page.chooseTelegraph],
  ] as const;

  return (
    <main
      id="main"
      className="text-[var(--tg-fg)] [--tg-fg-dim:#d4d4d4] [--tg-fg-faint:#a8a8a8] [[data-tg-theme=light]_&]:[--tg-fg-dim:#2b2b30] [[data-tg-theme=light]_&]:[--tg-fg-faint:#52525a]"
    >
      <section className="border-b border-[var(--tg-line)] px-4 pb-14 pt-28 md:px-8 md:pb-20 md:pt-40">
        <div className="mx-auto w-full max-w-[1180px]">
          <Eyebrow>Alternatives</Eyebrow>
          <h1 className="m-0 mt-5 max-w-[900px] text-[clamp(32px,5vw,60px)] font-normal leading-[1.08] tracking-[-0.01em]">
            Telegraph as an alternative to {page.name}
          </h1>
          <p className={`m-0 mt-8 max-w-[860px] ${body}`}>{page.summary}</p>
        </div>
      </section>

      <Section className="!py-14 md:!py-20">
        <h2 className={h2}>Side by side</h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[640px] table-fixed border-collapse text-[14px] leading-[1.7] text-[var(--tg-fg-dim)]">
            <thead>
              <tr className="text-[var(--tg-fg)]">
                <th className={`${cell} w-[20%]`}></th>
                <th scope="col" className={cell}>{page.name}</th>
                <th scope="col" className={cell}>Telegraph</th>
              </tr>
            </thead>
            <tbody>
              {page.rows.map(([topic, them, us]) => (
                <tr key={topic}>
                  <th scope="row" className={`${cell} font-medium text-[var(--tg-fg)]`}>{topic}</th>
                  <td className={cell}>{them}</td>
                  <td className={cell}>{us}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section className="!py-14 md:!py-20">
        <div className="grid gap-10 md:grid-cols-2">
          {choices.map(([label, reasons]) => (
            <div key={label}>
              <h2 className={h2}>Choose {label} if...</h2>
              <ul className={`m-0 mt-6 flex list-disc flex-col gap-3 pl-5 ${body}`}>
                {reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <CtaButton href="https://anjoman.ai" target="_blank" variant="themed" className="hover:!animate-none">
            Try a request
          </CtaButton>
        </div>
      </Section>

      <Section className="!py-14 md:!py-20">
        <h2 className={h2}>Start with Telegraph</h2>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link href="https://anjoman.ai/docs/using/mcp-server" target="_blank" rel="noopener noreferrer" className={outlineBtn}>
            Connect by MCP
          </Link>
          <Link href="https://anjoman.ai/docs" target="_blank" rel="noopener noreferrer" className={outlineBtn}>
            Read the docs
          </Link>
        </div>
        <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[14px]">
          {ALTERNATIVES.filter((a) => a.slug !== page.slug).map((a) => (
            <li key={a.slug}>
              <Link href={`/alternatives/${a.slug}`} className="text-[var(--tg-fg-dim)] underline underline-offset-4 hover:text-[var(--tg-fg)]">
                Telegraph and {a.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
