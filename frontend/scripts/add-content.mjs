#!/usr/bin/env node
/**
 * Zero-dependency CLI helper to publish a new Reel + YouTube + Report entry.
 * All fields are optional — blank fields are omitted from JSON.
 * Usage:
 *   node scripts/add-content.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentPath = path.resolve(__dirname, '../src/resources/content-library.json');

const THUMB_BY_CATEGORY = {
  Cybersecurity: '/assets/content/cybersecurity.svg',
  'Agentic AI': '/assets/content/agentic-ai.svg',
  AI: '/assets/content/agentic-ai.svg',
  AGI: '/assets/content/research.svg',
  Robotics: '/assets/content/robotics.svg',
  Research: '/assets/content/research.svg',
  Space: '/assets/content/space.svg',
};

function todayIST() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

const rl = readline.createInterface({ input, output });

try {
  const rawTitle = (await rl.question('Title (optional): ')).trim();
  const seriesTag = (await rl.question('Series tag (e.g. Test #4, optional): ')).trim();
  const category = (await rl.question('Category [Cybersecurity]: ')).trim() || 'Cybersecurity';
  const defaultDate = todayIST();
  const publishedDate = (await rl.question(`Published date [${defaultDate}]: `)).trim() || defaultDate;
  const description = (await rl.question('Short description (optional): ')).trim();
  const reportUrl = (await rl.question('Report URL (optional): ')).trim();
  const videoUrl = (await rl.question('YouTube URL (optional): ')).trim();
  const reelUrl = (await rl.question('Instagram Reel URL (optional): ')).trim();
  const rawTags = (await rl.question('Tags comma-separated (optional): ')).trim();

  if (!rawTitle && !seriesTag && !description && !reportUrl && !videoUrl && !reelUrl) {
    console.log('\nNo content fields provided — skipped cleanly without modifying JSON.');
    process.exit(0);
  }

  const title = rawTitle || seriesTag || `Daily Update (${publishedDate})`;
  const data = JSON.parse(fs.readFileSync(contentPath, 'utf8'));
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const id = `${publishedDate}-${slug}`;

  // Only include non-blank optional fields.
  const entry = {
    id,
    title,
    category,
    thumbnail: THUMB_BY_CATEGORY[category] || '/assets/content/agentic-ai.svg',
    publishedDate,
  };
  if (seriesTag) entry.seriesTag = seriesTag;
  if (description) entry.description = description;
  if (reportUrl) entry.reportUrl = reportUrl;
  if (videoUrl) entry.videoUrl = videoUrl;
  if (reelUrl) entry.reelUrl = reelUrl;

  const tags = rawTags
    ? rawTags.split(',').map((t) => t.trim()).filter(Boolean)
    : [];
  if (tags.length > 0) entry.tags = tags;

  data.entries = [entry, ...(data.entries || [])].sort((a, b) =>
    (b.publishedDate || '').localeCompare(a.publishedDate || '')
  );
  if (!data.categories?.includes(category)) {
    data.categories = [...(data.categories || ['All']), category];
  }

  fs.writeFileSync(contentPath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
  console.log(`\nAdded "${title}" (${publishedDate}) to ${contentPath}`);
  console.log('Next step: git add . && git commit -m "content: publish new post" && git push');
} finally {
  rl.close();
}
