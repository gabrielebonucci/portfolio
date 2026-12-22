import fs from "node:fs"
import path from "node:path"
import { expect, test } from "vitest"
import { cvService, siteConfig, whatsappUrl } from "@/lib/site-config"
import { getService, services } from "@/lib/services"
import { getWork, works } from "@/lib/works"
import { bio, education, experience, outside, skills } from "@/lib/about"

test("whatsappUrl", () => {
  expect(whatsappUrl()).toBe("https://wa.me/393661473344")
  expect(whatsappUrl("Ciao Gabriele")).toBe("https://wa.me/393661473344?text=Ciao%20Gabriele")
})

test("services in order", () => {
  expect(services.map((s) => [s.number, s.slug])).toEqual([["01", "prenota-calcetto"]])
  for (const s of services) expect(getWork(s.workSlug)).toBeDefined()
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

test("own works have a screenshot", () => {
  for (const w of works.filter((w) => w.kind === "own")) expect(w.image, w.slug).toBeDefined()
})

test("images exist", () => {
  for (const w of works) {
    if (w.image) expect(fs.existsSync(path.join(process.cwd(), "public", w.image.src)), w.image.src).toBe(true)
  }
})

test("honesty", () => {
  const all = JSON.stringify({ siteConfig, cvService, services, works, bio, skills, experience, education, outside }).toLowerCase()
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

test("back-end languages only under Claude Code", () => {
  const withClaude = "Progetti sviluppati con Claude Code"
  for (const name of ["Node.js", "Express", "PHP", "Laravel"]) {
    expect(skills.filter((s) => s.items.includes(name)).map((s) => s.title), name).toEqual([withClaude])
  }
})
