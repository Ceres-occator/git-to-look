import fs from "node:fs";
import path from "node:path";
import MiniSearch from "minisearch";
import { z } from "zod";
import { CatalogToolSchema } from "../src/types/catalog.ts";

const ROOT_DIR = process.cwd();
const CATALOG_PATH = path.join(ROOT_DIR, "src", "data", "catalog.json");
const SEARCH_INDEX_PATH = path.join(ROOT_DIR, "public", "search-index.json");

function main(): void {
  if (!fs.existsSync(CATALOG_PATH)) {
    console.error(
      "ERROR: src/data/catalog.json not found. Run `npm run sync:github` first."
    );
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(CATALOG_PATH, "utf-8"));
  const catalog = z.array(CatalogToolSchema).parse(raw);

  const miniSearch = new MiniSearch({
    idField: "slug",
    fields: ["name", "tagline", "replacesText", "category", "license"],
    storeFields: ["slug"],
    searchOptions: {
      boost: { name: 3, replacesText: 2, category: 1.5 },
      fuzzy: 0.2,
      prefix: true,
    },
  });

  const documents = catalog.map((tool) => ({
    slug: tool.slug,
    name: tool.name,
    tagline: tool.tagline,
    replacesText: tool.replaces.join(" "),
    category: tool.category,
    license: tool.license,
  }));

  miniSearch.addAll(documents);

  fs.mkdirSync(path.dirname(SEARCH_INDEX_PATH), { recursive: true });
  fs.writeFileSync(SEARCH_INDEX_PATH, JSON.stringify(miniSearch.toJSON()));
  console.log(
    `Built MiniSearch index for ${documents.length} tools -> public/search-index.json`
  );
}

main();
