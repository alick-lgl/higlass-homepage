import { cp, mkdir, rm } from "node:fs/promises";

await rm("public", { recursive: true, force: true });
await mkdir("public", { recursive: true });
await cp("index.html", "public/site.html");
await cp("styles.css", "public/styles.css");
await cp("script.js", "public/script.js");
await cp("assets", "public/assets", { recursive: true });
