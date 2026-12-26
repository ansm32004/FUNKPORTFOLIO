import fs from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, validateSessionToken } from "@/lib/auth";
import { getVisibility } from "@/lib/visibility";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const HTML_PATH = path.join(process.cwd(), "src/content/till-case-study.html");

// Runs inside the iframe: outbound links open in a new tab instead of
// navigating the embedded frame; in-page #anchors keep working.
const FRAME_SCRIPT = `<script>
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a[href]");
  if (!a) return;
  var href = a.getAttribute("href");
  if (!href || href.charAt(0) === "#") return;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
}, true);
</script>`;

let cachedHtml = null;

export async function GET() {
  const cookieStore = await cookies();
  const isAdmin = Boolean(validateSessionToken(cookieStore.get(SESSION_COOKIE_NAME)?.value));
  const visibility = await getVisibility();

  if (visibility["till"] === false && !isAdmin) {
    return new Response("Not found", { status: 404 });
  }

  if (!cachedHtml || process.env.NODE_ENV !== "production") {
    const raw = await fs.readFile(HTML_PATH, "utf8");
    cachedHtml = raw.replace(/<\/body>|$/i, (m) => FRAME_SCRIPT + m);
  }

  return new Response(cachedHtml, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
