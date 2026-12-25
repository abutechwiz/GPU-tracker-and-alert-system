import { existsSync } from 'node:fs';
import { AppConfig } from '../config/app-config';
import { ParserSelectors } from '../common/types';
import { parseProductPage } from '../htmlParser/product-parser';
import { fetchPage } from '../retailer/fetch-page';

/** Fetches one product page and prints what the tracker would extract. */
async function main() {
  const [url, selectorsJson] = process.argv.slice(2);
  if (!url) {
    console.error("Usage: npm run check-url -- <url> ['<selectors json>']");
    process.exitCode = 2;
    return;
  }
  if (existsSync('.env')) process.loadEnvFile('.env');

  const selectors = JSON.parse(selectorsJson ?? '{}') as ParserSelectors;
  const { status, html } = await fetchPage(url, new AppConfig());
  const parsed = parseProductPage(html, selectors);
  console.log(JSON.stringify({ status, ...parsed }, null, 2));
  if (parsed.price === null && parsed.inStock === null) process.exitCode = 1;
}

main().catch((error: Error) => {
  console.error(`Failed: ${error.message}`);
  process.exitCode = 1;
});
