import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { launch } from "chrome-launcher";
import lighthouse, { generateReport } from "lighthouse";
import puppeteer from "puppeteer";
import browserConfigModule from "../../src/e2e/browser-config.mjs";
import lighthouseModule from "../../src/e2e/lighthouse.mjs";

const config = browserConfigModule({
  environment: process.env,
  platform: process.platform,
  fileExists: existsSync,
  userId: process.getuid?.(),
});
const preset = Object.fromEntries(
  process.argv.slice(2).map((argument) => {
    const [name, value] = argument.replace(/^--/, "").split("=", 2);
    return [name, value];
  }),
);
await lighthouseModule().runLighthouse({
  environment: {
    ...process.env,
    ...(preset["form-factor"] ? { LIGHTHOUSE_FORM_FACTOR: preset["form-factor"] } : {}),
    ...(preset.throttling ? { LIGHTHOUSE_THROTTLING: preset.throttling } : {}),
  },
  logger: console,
  fs: { mkdir, writeFile },
  paths: { join, resolve },
  launch,
  lighthouse,
  generateReport,
  puppeteer,
  browserConfig: config,
});
