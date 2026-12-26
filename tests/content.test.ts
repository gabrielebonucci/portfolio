import fs from "node:fs"
import path from "node:path"
import { expect, test } from "vitest"
import { cvService, siteConfig, whatsappUrl } from "@/lib/site-config"
import { getService, services } from "@/lib/services"
import { getWork, works } from "@/lib/works"
import { bio, education, experience, outside } from "@/lib/about"

test("whatsappUrl", () => {
  expect(whatsappUrl()).toBe("https://wa.me/393661473344")
  expect(whatsappUrl("Ciao Gabriele")).toBe("https://wa.me/393661473344?text=Ciao%20Gabriele")
})

test("services in order", () => {
  expect(services.map((s) => [s.number, s.slug])).toEqual([
    ["01", "software-su-misura"],
    ["02", "siti-e-app"],
    ["03", "automazioni-ai"],
    ["04", "prenota-calcetto"],
  ])
  for (const s of services) for (const slug of [s.workSlug, ...(s.alsoSee ?? [])]) expect(getWork(slug), slug).toBeDefined()
  expect(getService("nope")).toBeUndefined()
})

test("works in order, agency works have no image", () => {
  expect(works.map((w) => w.slug)).toEqual([
    "regia",
    "prenota-calcetto",
    "barton-ai",
    "motion-design",
    "trankiliti-fc",
    "campetto-dei-trankiliti",
    "web-hospitality",
    "gestionale-prenotazioni",
    "web-beauty",
    "cruscotto-post-vendita",
  ])
  for (const w of works.filter((w) => w.kind === "agency")) {
    expect(w.image ?? w.phone ?? w.video, w.slug).toBeUndefined()
  }
})

test("the home shows only the strongest works", () => {
  expect(works.filter((w) => w.onHome).map((w) => w.slug)).toEqual(["regia", "prenota-calcetto"])
  expect(works.filter((w) => w.unlisted).map((w) => w.slug)).toEqual(["cruscotto-post-vendita"])
})

test("own works have a screenshot or a video", () => {
  for (const w of works.filter((w) => w.kind === "own")) expect(w.image ?? w.video, w.slug).toBeDefined()
})

test("images exist", () => {
  for (const w of works) {
    for (const src of [w.image?.src, w.phone?.src, w.video?.src, w.video?.poster]) {
      if (src) expect(fs.existsSync(path.join(process.cwd(), "public", src)), src).toBe(true)
    }
  }
})

test("honesty", () => {
  const all = JSON.stringify({ siteConfig, cvService, services, works, bio, experience, education, outside }).toLowerCase()
  for (const bad of ["assistente whatsapp", "assistenti whatsapp", "vercel.app", "booking.com", "15 minuti", "ambrosi", "boolflix", "partita iva", "p.iva", "€"]) {
    expect(all, bad).not.toContain(bad)
  }
  // Nobody uses Prenota Calcetto yet: the service and the work must both say so
  for (const calcetto of [getService("prenota-calcetto"), getWork("prenota-calcetto")]) {
    expect(JSON.stringify(calcetto)).toContain("online con un campo di prova")
    expect(JSON.stringify(calcetto)).not.toContain("in prova con")
  }
  // The manager can't set the cancellation rules: a player can cancel until the hour starts
  expect(JSON.stringify(getService("prenota-calcetto")!.steps)).not.toContain("disdett")
  expect(JSON.stringify(getWork("cruscotto-post-vendita"))).toContain("settore automotive")
})

test("freelance today, GraphxStudio is over", () => {
  expect(siteConfig.role).toBe("Full Stack Developer")
  expect(experience.filter((e) => e.period.endsWith("oggi")).map((e) => e.company)).toEqual(["Freelance"])
  expect(experience.find((e) => e.company === "GraphxStudio")?.period).toBe("ago 2026 - dic 2026")
  // The introduction speaks about today: the agency belongs to the past
  expect(bio[0]).toContain("freelance")
  expect(bio[0]).toContain("Digitale Locale")
  expect(bio[0].toLowerCase()).not.toMatch(/graphx|agenzia|junior/)
})

test("Gabriele does the work, not the agents", () => {
  const all = JSON.stringify({ siteConfig, services, works, bio, experience, outside }).toLowerCase()
  for (const bad of ["squadra di agenti", "miei agenti", "gli agenti"]) expect(all, bad).not.toContain(bad)
})

test("short copy: two sentences at most for each block", () => {
  const blocks = [...bio, ...outside, ...experience.map((e) => e.text), ...education.map((e) => e.text ?? "")]
  for (const text of blocks) expect(text.split(/[.!?](?:\s|$)/).filter(Boolean).length, text).toBeLessThanOrEqual(2)
})

test("back-end languages are never listed as his own skills", () => {
  const about = JSON.stringify({ bio, experience, education, outside })
  for (const name of ["Node.js", "Express", "PHP", "Laravel"]) expect(about, name).not.toContain(name)
})
