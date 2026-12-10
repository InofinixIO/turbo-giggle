import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resources, getResourcePath } from '../src/data/resourcesData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '..', 'public');

const BASE_URL = 'https://cocoonmail.com';
const TODAY = '2026-12-10';

const publishedItems = resources.filter(
  (item) =>
    !item.isSample &&
    (item.type === 'guide' || item.type === 'video' || item.type === 'case-study')
);

function buildSitemapResourcesBlock(): string {
  const staticResourcePaths = [
    '/resources',
    '/resources/guides',
    '/resources/videos',
    '/resources/templates',
    '/resources/case-studies'
  ];

  const staticEntries = staticResourcePaths.map(
    (route) => `  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
  );

  const detailEntries = publishedItems.map((item) => {
    const itemPath = getResourcePath(item);
    const lastmod = item.updatedAt || item.publishedAt || TODAY;
    return `  <url>
    <loc>${BASE_URL}${itemPath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`;
  });

  return [
    '  <!-- Resources -->',
    ...staticEntries,
    ...detailEntries
  ].join('\n');
}

function buildLlmsResourcesSection(): string {
  const lines = [
    '<!-- RESOURCES:START -->',
    '## Resources Hub',
    '',
    `- [Resources Hub](${BASE_URL}/resources): Filterable library of Cocoonmail guides, video walkthroughs, and customer case studies.`,
    `- [Growth Guides](${BASE_URL}/resources/guides): Playbooks on WhatsApp commerce, Email deliverability, and lifecycle automation.`,
    `- [Video Tutorials](${BASE_URL}/resources/videos): Walkthroughs and product tutorials for campaigns, flows, and Meta catalog sync.`,
    `- [Template Sandbox](${BASE_URL}/resources/templates): Interactive builder and pre-approved templates for Email and WhatsApp.`,
    `- [Case Studies](${BASE_URL}/resources/case-studies): Verified customer outcomes and omni-channel benchmarks.`
  ];

  for (const item of publishedItems) {
    lines.push(
      `- [${item.title}](${BASE_URL}${getResourcePath(item)}): ${item.summary}`
    );
  }

  lines.push('<!-- RESOURCES:END -->');
  return lines.join('\n');
}

function syncSitemap(): void {
  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  const content = fs.readFileSync(sitemapPath, 'utf8');
  const replacement = buildSitemapResourcesBlock() + '\n\n  <!-- Company -->';
  const pattern = /  <!-- Resources -->[\s\S]*?  <!-- Company -->/;

  if (!pattern.test(content)) {
    throw new Error('Could not find <!-- Resources --> ... <!-- Company --> block in public/sitemap.xml');
  }

  const updated = content.replace(pattern, replacement);
  fs.writeFileSync(sitemapPath, updated, 'utf8');
}

function syncMarkdownFile(fileName: string): void {
  const filePath = path.join(publicDir, fileName);
  const content = fs.readFileSync(filePath, 'utf8');
  const section = buildLlmsResourcesSection();
  const markerPattern = /<!-- RESOURCES:START -->[\s\S]*?<!-- RESOURCES:END -->/;

  let updated: string;
  if (markerPattern.test(content)) {
    updated = content.replace(markerPattern, section);
  } else {
    updated = `${content.trimEnd()}\n\n${section}\n`;
  }

  fs.writeFileSync(filePath, updated, 'utf8');
}

syncSitemap();
syncMarkdownFile('llms.txt');
syncMarkdownFile('llms-full.txt');

console.log(
  `Synced Resources discovery files (published detail items: ${publishedItems.length}, excluded sample items: ${resources.filter((r) => r.isSample).length}).`
);
