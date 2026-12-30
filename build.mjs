import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
for (const server of [false, true]) {
  const result = await build({
    entryPoints: ["src/views.js"],
    bundle: true,
    write: false,
    define: { SERVER: String(server) },
    target: "es2022",
    charset: "utf8",
    minify: true,
  });
  const code = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
  const hash = createHash("sha256").update(code).digest("base64");
  let head = readFileSync("src/shell.html", "utf8");
  if (server) head = head.replace("content=no-referrer", "content=same-origin");
  else
    head = head.replace(
      "<title>",
      `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; connect-src https://hn.algolia.com; img-src 'self' data:; worker-src 'self'; manifest-src 'self'"><link rel="manifest" href="./manifest.webmanifest"><title>`,
    );
  writeFileSync(
    (server ? "pages" : "docs") + "/index.html",
    head + "<script>" + code + "</script></html>",
  );
}
writeFileSync(
  "docs/sw.js",
  readFileSync("sw.template.js", "utf8").replace(
    "VERSION_ID",
    createHash("sha256")
      .update(readFileSync("docs/index.html"))
      .digest("hex")
      .slice(0, 16),
  ),
);
