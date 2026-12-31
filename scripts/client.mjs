// Import only reviewed, public files from a committed Davflare tree.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { ids } from "../shared/i18n/resolve.mjs";

const [mode, repo, ref = "HEAD"] = process.argv.slice(2);
if (!repo || !["check", "sync"].includes(mode))
  throw Error("Usage: node scripts/client.mjs check|sync <Davflare checkout> [commit]");
const git = (...args) => execFileSync("git", ["-C", repo, ...args]);
const sha = git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").toString().trim();
const files = [
  "src/app/docsSite.ts", "functions/_locale.ts", "functions/siteManifest.ts", "functions/sitePages.ts",
  ...["base", "bookshelf", "directory", "docs", "downloads", "gallery", "podcast"].map(n => "functions/siteTemplates/" + n + ".ts"),
  "shared/collectionArt.mjs", "shared/i18n/locales.mjs", "shared/i18n/resolve.mjs", "shared/i18n/format.mjs",
  ...["visitor", "publishing"].flatMap(domain => ids.map(id => "shared/i18n/messages/" + domain + "/" + id + ".json")),
  "public/logo144.png",
  ...["workspace", "workspace-en", "drive-home", "bookmark-library", "share", "grid-dark", "social"].map(n => "docs/screenshots/" + n + ".png"),
  ...["sponsorPublic", "sponsorCopy", "sponsorVerify", "sponsorStore"].map(n => "website/sponsor/" + n + ".js"),
];
const updates = files.map(file => {
  const source = file.replace(/^website\/sponsor\//, "extension/");
  const data = git("show", sha + ":" + source);
  return {file, data};
}).filter(({file, data}) => !readFileSync(file).equals(data));
for (const {file, data} of updates) {
  console.log(mode, file);
  if (mode === "sync") writeFileSync(file, data);
}
if (mode === "sync") writeFileSync("client-revision.txt", sha + "\n");
else if (updates.length) throw Error("Client snapshot differs from " + sha);
console.log(files.length, "public files checked against", sha);
