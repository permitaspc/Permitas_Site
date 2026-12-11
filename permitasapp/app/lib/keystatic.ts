import { createReader } from "@keystatic/core/reader";
import { localReaderConfig } from "../../keystatic.config";

// Always read bundled local content from process.cwd() so public pages and ISR
// never 500 on missing GITHUB_TOKEN or GitHub API path mismatches.
// Keystatic Admin (/keystatic) still uses the default GitHub config export.
export const reader = createReader(process.cwd(), localReaderConfig);
