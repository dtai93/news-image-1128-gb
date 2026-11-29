// Counts tiers and regions and rejects a stories file that would not fit the page.
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../data/stories.json', import.meta.url), 'utf8'));
const need = ['date', 'asof_utc', 'tagline', 'figures', 'timeline', 'stories', 'date_check', 'sources'];
const storyKeys = ['n', 'tier', 'status', 'region', 'field', 'place', 'lat', 'lon', 'headline', 'dek', 'source', 'scene', 'url'];
const regions = new Set(['Europe', 'Americas', 'Asia', 'Middle East', 'Africa', 'Oceania', 'World']);
const statuses = new Set(['REPORTED', 'CLAIM', 'OFFICIAL', 'RESULT', 'ONGOING']);
const tiers = new Set(['lead', 'main', 'also']);
const words = (s) => s.trim().split(/\s+/).filter(Boolean);
const errors = [];

for (const key of need) if (data[key] == null) errors.push(`missing ${key}`);
if (!data.tagline || data.tagline.split(' · ').length !== 3) errors.push('tagline needs 3 parts');
if (!Array.isArray(data.figures) || data.figures.length !== 6) errors.push('figures must be 6');
if (!Array.isArray(data.timeline) || data.timeline.length < 5 || data.timeline.length > 6) errors.push('timeline must be 5 or 6');
if (!Array.isArray(data.date_check) || data.date_check.length < 4 || data.date_check.length > 6) errors.push('date_check must be 4 to 6');
if (!Array.isArray(data.stories) || data.stories.length < 40 || data.stories.length > 42) errors.push(`stories ${data.stories?.length} not in 40-42`);

const tierCount = {};
const regionCount = {};
const places = new Map();
const nums = new Set();

for (const story of data.stories ?? []) {
  for (const key of storyKeys) if (story[key] == null || story[key] === '') errors.push(`#${story.n} missing ${key}`);
  if (!tiers.has(story.tier)) errors.push(`#${story.n} bad tier`);
  if (!statuses.has(story.status)) errors.push(`#${story.n} bad status`);
  if (!regions.has(story.region)) errors.push(`#${story.n} bad region`);
  tierCount[story.tier] = (tierCount[story.tier] ?? 0) + 1;
  regionCount[story.region] = (regionCount[story.region] ?? 0) + 1;
  const hw = words(story.headline ?? '');
  if (hw.length > 8) errors.push(`#${story.n} headline ${hw.length} words`);
  if (story.tier === 'also' && (story.headline ?? '').length > 48) errors.push(`#${story.n} also headline ${story.headline.length} chars`);
  const dw = words(story.dek ?? '');
  if (dw.length > 16) errors.push(`#${story.n} dek ${dw.length} words`);
  if (nums.has(story.n)) errors.push(`duplicate n ${story.n}`);
  nums.add(story.n);
  const place = story.place;
  if (places.has(place)) errors.push(`duplicate place ${place} (#${places.get(place)} and #${story.n})`);
  else places.set(place, story.n);
  if (!/\d|\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/i.test(story.dek ?? '')) errors.push(`#${story.n} dek has no number`);
}

if (tierCount.lead !== 3) errors.push(`leads ${tierCount.lead}`);
if (tierCount.main !== 10) errors.push(`mains ${tierCount.main}`);
const ids = [...nums].sort((a, b) => a - b);
for (let i = 1; i <= (data.stories?.length ?? 0); i++) if (!nums.has(i)) errors.push(`missing n ${i}`);

for (const item of data.timeline ?? []) {
  if (!/^\d{2}:\d{2}$/.test(item.utc ?? '')) errors.push(`bad utc ${item.utc}`);
  if (words(item.text ?? '').length > 5) errors.push(`timeline "${item.text}" over 5 words`);
}

console.log('stories', data.stories?.length, 'tiers', tierCount);
console.log('regions', regionCount);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('ok');
