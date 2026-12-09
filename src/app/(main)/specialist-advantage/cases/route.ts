import { CASE_COLUMNS, loadCases } from "@/lib/specialist-advantage"

export const dynamic = "force-dynamic"

export async function GET() {
  return Response.json(
    { columns: CASE_COLUMNS, rows: await loadCases() },
    { headers: { "X-Robots-Tag": "noindex" } },
  )
}
