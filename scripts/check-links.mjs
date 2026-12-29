// Checks every link, image and #anchor in the built site.
// Add --external to also check links to other sites.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const SITE = 'https://ekirov.github.io';
const pages = readdirSync('dist', { recursive: true }).filter((file) => file.endsWith('.html'));
const read = (file) => readFileSync(file, 'utf8');
const problems = [];
const external = new Set();

function resolve(pathname) {
  const file = join('dist', decodeURIComponent(pathname));
  const target = pathname.endsWith('/') ? join(file, 'index.html') : file;
  return statSync(target, { throwIfNoEntry: false })?.isFile() ? target : undefined;
}

if (pages.length === 0) problems.push('dist has no pages. Run "npm run build" first.');

for (const page of pages) {
  const html = read(join('dist', page));
  const base = new URL(page.replaceAll('\\', '/').replace(/index\.html$/, ''), `${SITE}/`);
  const urls = [...html.matchAll(/\s(?:href|src|poster|content)="([^"]+)"/g)]
    .filter(([attr, value]) => !attr.trim().startsWith('content') || value.startsWith(SITE))
    .map((match) => match[1]);
  for (const [, set] of html.matchAll(/\ssrcset="([^"]+)"/g)) urls.push(...set.split(',').map((s) => s.trim().split(' ')[0]));

  for (const raw of urls) {
    const url = new URL(raw.replaceAll('&amp;', '&'), base);
    if (!url.protocol.startsWith('http')) continue;
    // Other projects under ekirov.github.io are separate sites.
    if (url.origin !== SITE || url.pathname.startsWith('/offside-detector/')) {
      external.add(url.href);
      continue;
    }
    const target = resolve(url.pathname);
    if (page === '404.html' && url.pathname === '/404/') continue;
    if (!target) problems.push(`${relative('.', page)}: broken link ${raw}`);
    else if (url.hash && !read(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) problems.push(`${page}: missing anchor ${raw}`);
  }
}

if (process.argv.includes('--external')) {
  await Promise.all([...external].map(async (url) => {
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) problems.push(`${url}: HTTP ${response.status}`);
    } catch (error) {
      problems.push(`${url}: ${error.message}`);
    }
  }));
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Links OK: ${pages.length} pages, ${external.size} external link(s) ${process.argv.includes('--external') ? 'checked' : 'not checked'}.`);
