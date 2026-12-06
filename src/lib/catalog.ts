import { z } from "zod";
import rawCatalog from "../data/catalog.json";
import rawPaidTools from "../../data/paid-tools.json";
import {
  CatalogToolSchema,
  PaidToolSchema,
  type CatalogTool,
  type PaidTool,
} from "../types/catalog";

const parsedCatalog = z.array(CatalogToolSchema).parse(rawCatalog);
const parsedPaidTools = z.array(PaidToolSchema).parse(rawPaidTools);

export function getCatalogTools(): CatalogTool[] {
  return parsedCatalog;
}

export function getPaidTools(): PaidTool[] {
  return parsedPaidTools;
}

export function getPaidToolMap(): Record<string, PaidTool> {
  const map: Record<string, PaidTool> = {};
  for (const p of parsedPaidTools) {
    map[p.slug] = p;
  }
  return map;
}

export function getPaidToolNamesMap(): Record<string, string> {
  const map: Record<string, string> = {};
  for (const p of parsedPaidTools) {
    map[p.slug] = p.name;
  }
  return map;
}
