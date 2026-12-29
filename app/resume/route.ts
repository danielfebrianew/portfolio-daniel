import { client } from "@/sanity/client";
import { resumeQuery } from "@/sanity/queries";

const resumeClient = client.withConfig({ useCdn: false });

export async function GET() {
  try {
    const file = await resumeClient.fetch(resumeQuery, {}, { cache: "no-store" });
    if (file?.mimeType !== "application/pdf" || !file.url?.startsWith("https://cdn.sanity.io/files/")) {
      return new Response("Resume unavailable", { status: 404 });
    }
    const url = new URL(file.url);
    url.searchParams.set("dl", "CV_Daniel_Febrian.pdf");
    return new Response(null, {
      status: 307,
      headers: { Location: url.href, "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Could not load the published CV", error);
    return new Response("Resume temporarily unavailable", { status: 503 });
  }
}
