// Content and accessibility checks for the portfolio.
// Usage: start the site (npm run build && npm start), then `npm run check`.
// BASE_URL defaults to http://localhost:3000. Exit code 1 if any check fails.
import { execFileSync } from "node:child_process"
import crypto from "node:crypto"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const BASE_URL = process.env.BASE_URL ?? "http://localhost:3000"
const CV_SIZE = 49487 // printed from docs/cv/cv.html
const SITE_DOMAIN = "https://www.gabrielebonucci.com"
const WHATSAPP = "https://wa.me/393661473344"
const CV_SERVICE = "https://cv.gabrielebonucci.com"

// Copied from lib/works.ts and lib/services.ts (an .mjs script can't import TS)
const WORKS = {
  regia: "Regia",
  "cruscotto-post-vendita": "Cruscotto Post-vendita",
  "campetto-dei-trankiliti": "Campetto dei Trankiliti",
  "prenota-calcetto": "Prenota Calcetto",
  "motion-design": "Motion design",
  "barton-ai": "Barton AI",
  "trankiliti-fc": "Trankiliti FC",
  "web-hospitality": "Web Hospitality",
  "gestionale-prenotazioni": "Gestionale prenotazioni",
  "web-beauty": "Web Beauty",
}
// Its page answers, but the home and the list never show it
const UNLISTED = "Cruscotto Post-vendita"
const UNLISTED_PATH = "/lavori/cruscotto-post-vendita"
const AGENCY = ["web-hospitality", "gestionale-prenotazioni", "web-beauty"]
const AGENCY_LABEL = "Fatto in agenzia da GraphxStudio"

const REQUIRED = {
  "/": ["Raccontami la tua idea", "Guarda i lavori", "Regia", "Prenota Calcetto", "Gabriele Bonucci"],
  "/servizi/software-su-misura": ["Software su misura", "Spoleto", "Regia", "Parliamone su WhatsApp"],
  "/servizi/siti-e-app": ["Siti web e app", "Spoleto", "circa 30 siti WordPress", "Parliamone su WhatsApp"],
  "/servizi/automazioni-ai": ["Automazioni e AI", "Barton AI", "Parliamone su WhatsApp"],
  "/servizi/prenota-calcetto": ["È online con un campo di prova e cerco il primo gestore", "Parliamone su WhatsApp"],
  "/lavori": [...Object.values(WORKS).filter((t) => t !== UNLISTED), "da GraphxStudio", "da agosto a dicembre 2026"],
  ...Object.fromEntries(
    Object.entries(WORKS).map(([slug, title]) => [
      `/lavori/${slug}`,
      [title, ...(AGENCY.includes(slug) ? [AGENCY_LABEL] : []), ...(slug === "cruscotto-post-vendita" ? ["settore automotive"] : [])],
    ]),
  ),
  "/chi-sono": ["freelance", "Digitale Locale", "dic 2026 - oggi", "GraphxStudio", "ago 2026 - dic 2026", "AgriEuro", "Boolean", "ITS Umbria Academy", "Scarica il CV"],
  "/privacy": ["Vercel"],
}
const FORBIDDEN = ["booking.com", "15 minuti", "15 minutes", "ambrosi", "boolflix", "partita iva", "p.iva", "francese", "spagnolo", "terminal://", "workbench", "scanlines", "cursor-glow", "_vercel/insights", "gsk_", "groq_api_key",
  // Services and demo removed in December 2026
  "assistente whatsapp", "assistenti whatsapp", "bar gelsomino", "/api/demo",
  // Nobody uses Prenota Calcetto yet
  "in prova con il primo", "chi lo usa ogni giorno",
  // Clients never see a vercel.app address
  "vercel.app",
  // The site stays on Vercel (Gabriele, 2026-11-08)
  "netlify",
  // The template the repo started from (its manifest and logo)
  "eincode", "ehsan",
  // Freelance since December 2026: the job at GraphxStudio is over
  "junior web developer", "ago 2026 - oggi", "lavoro da graphxstudio", "lavoro in agenzia da",
  // Agency works have no official clients to point to (Web Hospitality) or are internal (Gestionale)
  "lavoro fatto per i clienti dell"]
const PRIVATE_REPO = /github\.com\/gabrielebonucci\/(barton-ai-platform|gestionale-prenotazioni-agriturismo|gestione-prenotazioni)\b/
const REDIRECTS = {
  "/projects": "/lavori",
  "/introduction": "/chi-sono",
  "/blog": "/",
  "/blog/boolflix-tmdb-react-search": "/",
  "/workbench": "/",
  "/servizi/assistente-whatsapp": "/",
  "/servizi/automazioni": "/servizi/automazioni-ai",
}

const results = []
const check = (name, ok, detail = "") => results.push({ name, ok, detail })
// Title and description of each page: two pages with the same one compete on Google
const titles = new Map()
// og:image URLs seen across the pages, loaded once each
const previews = new Set()

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
}

// WCAG 2.x relative luminance and contrast ratio
function luminance(hex) {
  const [r, g, b] = hex.replace("#", "").match(/../g).map((h) => {
    const c = parseInt(h, 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function filesUnder(dir, exts) {
  const abs = path.join(root, dir)
  if (!fs.existsSync(abs)) return []
  return fs.readdirSync(abs, { recursive: true, withFileTypes: true })
    .filter((d) => d.isFile() && exts.some((e) => d.name.endsWith(e)))
    .map((d) => path.join(d.parentPath ?? d.path, d.name))
}

// Static: colour contrast from globals.css
{
  const css = fs.readFileSync(path.join(root, "app/globals.css"), "utf8")
  const v = (name) => css.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`))?.[1]
  const pairs = [
    ["fg on blue", v("fg"), v("blue")],
    ["fg-soft on blue", v("fg-soft"), v("blue")],
    ["fg on deep", v("fg"), v("deep")],
    ["blue on fg (buttons)", v("blue"), v("fg")],
  ]
  for (const [name, fg, bg] of pairs) {
    if (!fg || !bg) check(`contrast ${name}`, false, "colour variable missing in globals.css")
    else {
      const ratio = contrast(fg, bg)
      check(`contrast ${name}`, ratio >= 4.5, ratio.toFixed(2))
    }
  }
}

// Static: text colours never faded with an alpha (white at 70% on blue drops below 4.5:1)
{
  const faded = []
  for (const file of [...filesUnder("app", [".tsx"]), ...filesUnder("components", [".tsx"])]) {
    const m = fs.readFileSync(file, "utf8").match(/\btext-(white|fg|fg-soft)\/\d+/g)
    if (m) faded.push(`${path.relative(root, file)}: ${m.join(", ")}`)
  }
  check("no faded text colours", faded.length === 0, faded.join("; "))
}

// Static: old site leftovers
check("lib/i18n.tsx removed", !fs.existsSync(path.join(root, "lib/i18n.tsx")))
{
  // Icons, manifest and placeholders of the template the repo started from ("Ein" logo, EINCODE)
  const leftovers = ["icon.svg", "icon-light-32x32.png", "icon-dark-32x32.png", "apple-icon.png", "placeholder-logo.png", "placeholder-logo.svg", "placeholder.svg", "site.webmanifest", "og-images"]
    .filter((f) => fs.existsSync(path.join(root, "public", f)))
  check("template icons removed from public/", leftovers.length === 0, leftovers.join(", "))
  const favicon = path.join(root, "app/favicon.ico")
  const hash = fs.existsSync(favicon) ? crypto.createHash("sha256").update(fs.readFileSync(favicon)).digest("hex") : ""
  check("favicon.ico is not the template's", hash !== "4c03ea525a246b486e351b4b87b5a3e0af4c35d6b7473280b5ad73efd97daefc")
}
{
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"))
  check("no @vercel/analytics", !pkg.dependencies?.["@vercel/analytics"] && !pkg.devDependencies?.["@vercel/analytics"])
}

// Static: the CV follows the same rules as the pages. Reading a PDF needs pdftotext (comes with Git for Windows and MiKTeX)
{
  let cv
  try {
    cv = execFileSync("pdftotext", [path.join(root, "public/cv.pdf"), "-"], { encoding: "utf8" }).replace(/\s+/g, " ").toLowerCase()
  } catch {
    console.log("SKIP cv.pdf text: pdftotext not found")
  }
  if (cv) {
    const bad = ["booking.com", "build vs buy", "back-end e database", "integrazioni in php", "meccatron", "bug al giorno"].filter((b) => cv.includes(b))
    check("cv.pdf has no forbidden text", bad.length === 0, bad.join(", "))
    check("cv.pdf does not say he still works at GraphxStudio", !/oggi in agenzia da graphxstudio|ago 2026 - oggi/.test(cv), "update docs/cv/cv.html, public/cv.pdf and CV_SIZE")
    check("cv.pdf lists Node, PHP and Laravel under Claude Code", /progetti sviluppati con claude code: node\.js, express, php, laravel/.test(cv))
  }
}

// Live: pages, redirects, sitemap, CV, CV service link
async function live() {
  for (const [route, needles] of Object.entries(REQUIRED)) {
    let html
    try {
      const res = await fetch(BASE_URL + route)
      html = await res.text()
      check(`${route} status 200`, res.status === 200, String(res.status))
    } catch (e) {
      check(`${route} reachable`, false, `${e.message} (is the server running on ${BASE_URL}?)`)
      continue
    }
    const text = visibleText(html)
    for (const n of needles) check(`${route} contains "${n}"`, text.includes(n))
    // The h1 as search engines read it (tags dropped, no space added): words must not run together
    const h1 = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1]?.replace(/<[^>]+>/g, "").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim()
    if (route === "/") check(`/ h1 reads "Tu metti l’idea. Io la faccio funzionare."`, h1 === "Tu metti l’idea. Io la faccio funzionare.", h1 ?? "no h1")
    if (route === "/") check("/ keeps the Google Search Console code", html.includes('<meta name="google-site-verification"'))
    if (route === "/" || route === "/lavori") check(`${route} does not show "${UNLISTED}"`, !text.includes(UNLISTED))
    check(`${route} has one h1`, (html.match(/<h1[\s>]/g) ?? []).length === 1)
    const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ""
    check(`${route} has its own title`, title.length > 0 && !titles.has(title), `"${title}" is also on ${titles.get(title)}`)
    titles.set(title, route)
    const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]?.replace(/\/$/, "")
    check(`${route} has its own canonical`, canonical === (SITE_DOMAIN + route).replace(/\/$/, ""), canonical ?? "none")
    const hidden = /<meta name="robots" content="[^"]*noindex/.test(html)
    check(`${route} is ${route === UNLISTED_PATH ? "hidden from" : "open to"} Google`, hidden === (route === UNLISTED_PATH))
    // A page that sets its own openGraph replaces the layout's, image included
    const ogImage = html.match(/<meta property="og:image" content="([^"]*)"/)?.[1]
    const ogSized = /<meta property="og:image:width" content="\d+"\/>/.test(html) && /<meta property="og:image:height" content="\d+"\/>/.test(html)
    check(`${route} has a link preview with its size`, Boolean(ogImage) && ogSized, ogImage ?? "no og:image")
    if (ogImage) previews.add(ogImage)
    check(`${route} links to WhatsApp`, html.includes(WHATSAPP))
    const lower = html.toLowerCase()
    for (const f of FORBIDDEN) check(`${route} has no "${f}"`, !lower.includes(f))
    const priv = html.match(PRIVATE_REPO)
    check(`${route} no links to private repos`, !priv, priv?.[0] ?? "")
  }

  for (const [route, target] of Object.entries(REDIRECTS)) {
    try {
      const res = await fetch(BASE_URL + route, { redirect: "manual" })
      const loc = res.headers.get("location") ?? ""
      const ok = [301, 307, 308].includes(res.status) && new URL(loc, BASE_URL).pathname === target
      check(`${route} redirects to ${target}`, ok, `${res.status} ${loc}`)
    } catch (e) {
      check(`${route} redirects to ${target}`, false, e.message)
    }
  }

  try {
    const xml = await (await fetch(BASE_URL + "/sitemap.xml")).text()
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
    const wrong = locs.filter((u) => !u.startsWith(SITE_DOMAIN))
    check("sitemap uses the custom domain", locs.length > 0 && wrong.length === 0, wrong[0] ?? "no <loc>")
    const paths = locs.map((u) => u.slice(SITE_DOMAIN.length) || "/")
    const missing = Object.keys(REQUIRED).filter((r) => r !== UNLISTED_PATH && !paths.includes(r))
    check("sitemap lists every page", missing.length === 0, missing.join(", "))
    check("sitemap leaves out the hidden work", !paths.includes(UNLISTED_PATH))
    const moved = Object.keys(REDIRECTS).filter((r) => paths.includes(r))
    check("sitemap has no moved page", moved.length === 0, moved.join(", "))
  } catch (e) {
    check("sitemap", false, e.message)
  }

  try {
    const robots = await (await fetch(BASE_URL + "/robots.txt")).text()
    check("robots.txt lets Google load CSS and JS", !/Disallow:\s*\/_next\//i.test(robots), robots.replace(/\s+/g, " ").slice(0, 120))
  } catch (e) {
    check("robots.txt lets Google load CSS and JS", false, e.message)
  }

  // Link preview (WhatsApp, Facebook, LinkedIn), icons and manifest, as they read them from the home page
  try {
    const html = await (await fetch(BASE_URL + "/")).text()
    // Absolute URLs point at the custom domain: check the copy served by BASE_URL
    const local = (u) => new URL(u.replace(/&amp;/g, "&"), BASE_URL).href.replace(SITE_DOMAIN, BASE_URL)
    const meta = (prop) => html.match(new RegExp(`<meta property="${prop}" content="([^"]*)"`))?.[1]
    const image = async (u) => {
      const res = await fetch(local(u))
      const size = (await res.arrayBuffer()).byteLength
      return { ok: res.status === 200 && /^image\//.test(res.headers.get("content-type") ?? ""), size, detail: `${res.status} ${res.headers.get("content-type")} ${size} B` }
    }

    check("home preview is the 1200x630 card", meta("og:image:width") === "1200" && meta("og:image:height") === "630", `${meta("og:image:width")}x${meta("og:image:height")}`)
    for (const og of previews) {
      const img = await image(og)
      // WhatsApp shows no preview for images over about 300 KB
      check(`preview ${og.replace(SITE_DOMAIN, "")} loads and is under 300 KB`, img.ok && img.size <= 300 * 1024, img.detail)
    }

    const links = [...html.matchAll(/<link[^>]*rel="(icon|apple-touch-icon)"[^>]*>/g)].map((m) => ({ rel: m[1], href: m[0].match(/href="([^"]*)"/)?.[1] }))
    check("has an icon and an apple-touch-icon", links.some((l) => l.rel === "icon") && links.some((l) => l.rel === "apple-touch-icon"))
    for (const l of links) {
      const img = await image(l.href)
      check(`${l.rel} ${l.href} loads`, img.ok, img.detail)
    }

    const manifestHref = html.match(/<link[^>]*rel="manifest"[^>]*href="([^"]*)"/)?.[1] ?? html.match(/<link[^>]*href="([^"]*)"[^>]*rel="manifest"/)?.[1]
    if (!manifestHref) check("manifest linked", false)
    else {
      const text = await (await fetch(local(manifestHref))).text()
      const manifest = JSON.parse(text)
      check("manifest names Gabriele, in the site's blue", manifest.name?.includes("Gabriele Bonucci") && manifest.theme_color === "#2f3cff", `${manifest.name} ${manifest.theme_color}`)
      check("manifest has no template text", !/eincode|ehsan/i.test(text))
      for (const icon of manifest.icons ?? []) {
        const img = await image(icon.src)
        check(`manifest icon ${icon.src} loads`, img.ok, img.detail)
      }
    }
  } catch (e) {
    check("link preview, icons and manifest", false, e.message)
  }

  try {
    const res = await fetch(BASE_URL + "/cv.pdf")
    const size = (await res.arrayBuffer()).byteLength
    const local = fs.statSync(path.join(root, "public/cv.pdf")).size
    check("cv.pdf is the new CV", res.status === 200 && size === CV_SIZE && local === CV_SIZE, `served ${size}, local ${local}, expected ${CV_SIZE}`)
  } catch (e) {
    check("cv.pdf is the new CV", false, e.message)
  }

  // The CV service link (cvService in lib/site-config.ts): when it is on, its address must open a page
  try {
    const html = await (await fetch(BASE_URL + "/")).text()
    const linked = html.includes(`href="${CV_SERVICE}`)
    if (!linked) check("CV service link is off", !html.includes(CV_SERVICE))
    else {
      const res = await fetch(CV_SERVICE)
      check("CV service link opens a page", res.status === 200, String(res.status))
    }
  } catch (e) {
    check("CV service link opens a page", false, e.message)
  }
}

await live()
let failed = 0
for (const r of results) {
  if (!r.ok) failed++
  console.log(`${r.ok ? "PASS" : "FAIL"} ${r.name}${r.ok || !r.detail ? "" : `: ${r.detail}`}`)
}
console.log(`\n${results.length - failed}/${results.length} passed`)
process.exit(failed ? 1 : 0)
