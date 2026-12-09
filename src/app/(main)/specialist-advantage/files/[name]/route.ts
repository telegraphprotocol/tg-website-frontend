import { readPackageFile } from "@/lib/specialist-advantage"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const file = await readPackageFile(name)
  if (!file) return new Response("Not found", { status: 404 })
  const inline = file.type.startsWith("application/pdf") || file.type.startsWith("image/")
  return new Response(new Uint8Array(file.body), {
    headers: {
      "Content-Type": file.type,
      "Content-Disposition": `${inline ? "inline" : "attachment"}; filename="${name}"`,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Robots-Tag": "noindex",
    },
  })
}
