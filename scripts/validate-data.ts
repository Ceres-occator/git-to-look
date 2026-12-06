import fs from "node:fs";
import path from "node:path";
import { z } from "zod";
import {
  CuratedToolSchema,
  PaidToolSchema,
  type CuratedTool,
  type PaidTool,
} from "../src/types/catalog.ts";

const ROOT_DIR = process.cwd();
const PAID_TOOLS_PATH = path.join(ROOT_DIR, "data", "paid-tools.json");
const TOOLS_DIR = path.join(ROOT_DIR, "data", "tools");

function main(): void {
  const errors: string[] = [];

  if (!fs.existsSync(PAID_TOOLS_PATH)) {
    console.error(`ERROR: Missing ${PAID_TOOLS_PATH}`);
    process.exit(1);
  }

  let paidTools: PaidTool[] = [];
  try {
    const rawPaid = JSON.parse(fs.readFileSync(PAID_TOOLS_PATH, "utf-8"));
    const parsed = z.array(PaidToolSchema).min(1).safeParse(rawPaid);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`paid-tools.json [${issue.path.join(".")}]: ${issue.message}`);
      }
    } else {
      paidTools = parsed.data;
      const seenPaid = new Set<string>();
      for (const p of paidTools) {
        if (seenPaid.has(p.slug)) {
          errors.push(`paid-tools.json: duplicate slug "${p.slug}"`);
        }
        seenPaid.add(p.slug);
      }
    }
  } catch (err) {
    errors.push(
      `paid-tools.json: invalid JSON (${err instanceof Error ? err.message : String(err)})`
    );
  }

  if (!fs.existsSync(TOOLS_DIR)) {
    console.error(`ERROR: Missing ${TOOLS_DIR}`);
    process.exit(1);
  }

  const toolFiles = fs
    .readdirSync(TOOLS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  if (toolFiles.length === 0) {
    errors.push("data/tools/: contains no .json files");
  }

  const curatedTools: CuratedTool[] = [];
  const seenToolSlugs = new Set<string>();
  const referencedPaidSlugs = new Set<string>();

  for (const filename of toolFiles) {
    const filePath = path.join(TOOLS_DIR, filename);
    try {
      const raw = JSON.parse(fs.readFileSync(filePath, "utf-8"));
      const parsed = CuratedToolSchema.safeParse(raw);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          errors.push(
            `data/tools/${filename} [${issue.path.join(".")}]: ${issue.message}`
          );
        }
        continue;
      }

      const tool = parsed.data;
      const expectedFilename = `${tool.slug}.json`;
      if (filename !== expectedFilename) {
        errors.push(
          `data/tools/${filename}: filename must match slug "${expectedFilename}"`
        );
      }

      if (seenToolSlugs.has(tool.slug)) {
        errors.push(`data/tools/${filename}: duplicate slug "${tool.slug}"`);
      }
      seenToolSlugs.add(tool.slug);

      for (const paidSlug of tool.replaces) {
        referencedPaidSlugs.add(paidSlug);
      }

      curatedTools.push(tool);
    } catch (err) {
      errors.push(
        `data/tools/${filename}: invalid JSON (${err instanceof Error ? err.message : String(err)})`
      );
    }
  }

  for (const paid of paidTools) {
    if (!referencedPaidSlugs.has(paid.slug)) {
      errors.push(
        `paid-tools.json: paid tool "${paid.slug}" is not referenced in any tool's "replaces" array`
      );
    }
  }

  if (errors.length > 0) {
    console.error("Validation failed with errors:");
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `Validated ${curatedTools.length} curated tools and ${paidTools.length} paid SaaS targets with 0 errors.`
  );
}

main();
