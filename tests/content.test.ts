import fs from "node:fs"
import path from "node:path"
import { expect, test } from "vitest"
import { whatsappUrl } from "@/lib/site-config"
import { getService, services } from "@/lib/services"
import { getWork, works } from "@/lib/works"
import { bio, education, experience, outside, skills } from "@/lib/about"

test("whatsappUrl", () => {
  expect(whatsappUrl()).toBe("https://wa.me/393661473344")
  expect(whatsappUrl("Ciao Gabriele")).toBe("https://wa.me/393661473344?text=Ciao%20Gabriele")
})

test("services in order", () => {
  expect(services.map((s) => [s.number, s.slug])).toEqual([
    ["01", "assistente-whatsapp"],
    ["02", "automazioni"],
    ["03", "prenota-calcetto"],
  ])
  expect(services[0].proof).toEqual({ kind: "demo" })
  for (const s of services) if (s.proof.kind === "work") expect(getWork(s.proof.workSlug)).toBeDefined()
  expect(getService("nope")).toBeUndefined()
})

test("works in order, agency works have no image", () => {
  expect(works.map((w) => w.slug)).toEqual([
    "cruscotto-post-vendita",
    "prenota-calcetto",
    "barton-ai",
    "web-hospitality",
    "gestionale-prenotazioni",
    "web-beauty",
    "trankiliti-fc",
  ])
  for (const w of works.filter((w) => w.kind === "agency")) expect(w.image).toBeUndefined()
})

// Prenota Calcetto: waiting for Gabriele (the app reads a real Supabase project; screenshot needs his ok)
const SCREENSHOT_PENDING = ["prenota-calcetto"]

test("own works have a screenshot", () => {
  for (const w of works.filter((w) => w.kind === "own" && !SCREENSHOT_PENDING.includes(w.slug))) {
    expect(w.image, w.slug).toBeDefined()
  }
})
test.todo("prenota-calcetto has a screenshot")

test("images exist", () => {
  for (const w of works) {
    if (w.image) expect(fs.existsSync(path.join(process.cwd(), "public", w.image.src)), w.image.src).toBe(true)
  }
})

test("honesty", () => {
  const all = JSON.stringify({ services, works, bio, skills, experience, education, outside }).toLowerCase()
  for (const bad of ["booking.com", "15 minuti", "ambrosi", "boolflix", "partita iva", "p.iva", "€"]) {
    expect(all, bad).not.toContain(bad)
  }
  const calcetto = getWork("prenota-calcetto")!
  expect(calcetto.line + calcetto.problem).toContain("in prova con il primo centro sportivo")
  expect(JSON.stringify(getWork("cruscotto-post-vendita"))).toContain("settore automotive")
  const wa = JSON.stringify(getService("assistente-whatsapp")).toLowerCase()
  for (const bad of ["twilio", "whatsapp business", "business api", "n8n", "costo", "euro"]) expect(wa, bad).not.toContain(bad)
  expect(wa).toContain("il resto lo decidiamo insieme")
})
