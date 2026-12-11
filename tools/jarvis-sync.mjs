/* Gleicht den jarvis_plan aller Wochen mit Firebase ab, ohne dass jemand die App öffnen muss.
   Startet die echte App im Hintergrund-Browser (?jarvis=1), damit dieselbe Berechnung wie in der
   Einkaufsliste gilt, wartet bis alles geschrieben ist und prüft danach per REST, was in Firebase steht. */
import { chromium } from "playwright";
import { spawn } from "node:child_process";

const PORT = 8123;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const srv = spawn("python3", ["-m", "http.server", String(PORT)], { stdio: "ignore" });
let browser, failed = "";
try {
  await sleep(1000);
  browser = await chromium.launch();
  const page = await (await browser.newContext({ serviceWorkers: "block" })).newPage();
  page.on("pageerror", e => console.log("Seitenfehler:", e.message));
  await page.goto(`http://localhost:${PORT}/index.html?jarvis=1`);

  /* warten, bis die App verbunden ist und jede Woche ausgewertet und geschrieben wurde */
  await page.waitForFunction(() => window.__jarvis && window.__jarvis.ready && window.__jarvis.evaluated >= window.__jarvis.weeks && window.__jarvis.pending === 0, null, { timeout: 120000, polling: 500 });
  await sleep(2500);   /* letzte Schreibvorgänge und Rückmeldungen abwarten */
  await page.waitForFunction(() => window.__jarvis.pending === 0, null, { timeout: 30000 });

  const info = await page.evaluate(() => ({ ok: window.__jarvis.ok, err: window.__jarvis.err, lastError: window.__jarvis.lastError, db: SYNC.firebase.databaseURL, hh: SYNC.haushalt, weeks: weeks.map(w => ({ id: w.id, plan: jarvisStable(jarvisPlanOf(w)) })) }));
  console.log(`Geschrieben: ${info.ok}, Fehler: ${info.err}${info.lastError ? " (" + info.lastError + ")" : ""}`);
  if (info.err) failed = "Firebase hat Schreibvorgänge abgelehnt: " + info.lastError;

  /* Gegenprobe direkt aus Firebase */
  for (const w of info.weeks) {
    const res = await fetch(`${info.db}/haushalte/${info.hh}/wochen/${w.id}/jarvis_plan.json`);
    if (!res.ok) { failed = failed || `${w.id}: Firebase antwortet mit ${res.status}`; continue; }
    const remote = await page.evaluate(v => jarvisStable(v), await res.json());
    const same = remote === w.plan;
    const n = same && remote ? Object.keys(JSON.parse(remote).items || {}).length : 0;
    console.log(`${w.id}: ${same ? "ok, " + n + " Artikel" : "STIMMT NICHT"}`);
    if (!same) failed = failed || `${w.id}: jarvis_plan in Firebase weicht von der Berechnung ab`;
  }
} catch (e) {
  failed = failed || String(e);
} finally {
  if (browser) await browser.close();
  srv.kill();
}
if (failed) { console.error("FEHLER:", failed); process.exit(1); }
console.log("jarvis_plan ist aktuell.");
