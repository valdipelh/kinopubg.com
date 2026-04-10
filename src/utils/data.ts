import fs from 'node:fs';
import path from 'node:path';

export interface Movie {
  id: number;
  url: string;
  ru_title: string;
  origin_title: string;
  kp_id: string;
  kp_rating: string;
  imdb_id: string;
  imdb_rating: string;
  tmdb_id: string;
  poster: string;
  backdrop: string;
  overview: string;
  slug: string;
}

export interface Serial {
  id: number;
  url: string;
  name: string;
  ename: string;
  kp_id: string;
  kp_rating: string;
  imdb_id: string;
  imdb_rating: string;
  tmdb_id: string;
  poster: string;
  backdrop: string;
  about: string;
  slug: string;
}

export interface Collection {
  id: number;
  collection_title: string;
  content_type: 'movie' | 'serial';
  content_id: number;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function parseCSV(filePath: string): string[][] {
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').filter(l => l.trim());
  // skip header
  return lines.slice(1).map(line => parseCSVLine(line));
}

function extractSlug(url: string): string {
  if (!url) return '';
  return url.replace(/^\/|\/$/g, '').replace(/\//g, '-');
}

export function getMovies(): Movie[] {
  const rows = parseCSV(path.join(process.cwd(), 'data/movies.csv'));
  return rows.map(row => ({
    id: parseInt(row[0]),
    url: row[1],
    slug: extractSlug(row[1]),
    ru_title: row[2],
    origin_title: row[3],
    kp_id: row[4],
    kp_rating: row[5]?.replace(',', '.'),
    imdb_id: row[6],
    imdb_rating: row[7],
    tmdb_id: row[8],
    poster: row[9],
    backdrop: row[10],
    overview: row[11] || '',
  })).filter(m => m.id && m.ru_title);
}

export function getSerials(): Serial[] {
  const rows = parseCSV(path.join(process.cwd(), 'data/serials.csv'));
  return rows.map(row => ({
    id: parseInt(row[0]),
    url: row[1],
    slug: extractSlug(row[1]),
    name: row[2],
    ename: row[3],
    kp_id: row[4],
    kp_rating: row[5]?.replace(',', '.'),
    imdb_id: row[6],
    imdb_rating: row[7],
    tmdb_id: row[8],
    poster: row[9],
    backdrop: row[10],
    about: row[11] || '',
  })).filter(s => s.id && s.name);
}

export function getCollections(): Collection[] {
  const rows = parseCSV(path.join(process.cwd(), 'data/collections.csv'));
  return rows.map(row => ({
    id: parseInt(row[0]),
    collection_title: row[1],
    content_type: row[2] as 'movie' | 'serial',
    content_id: parseInt(row[3]),
  })).filter(c => c.id && c.collection_title);
}

export function getCollectionGroups(collections: Collection[]): Map<string, Collection[]> {
  const groups = new Map<string, Collection[]>();
  for (const c of collections) {
    const title = c.collection_title;
    if (!groups.has(title)) {
      groups.set(title, []);
    }
    groups.get(title)!.push(c);
  }
  return groups;
}

export function slugify(text: string): string {
  const map: Record<string, string> = {
    'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo',
    'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm',
    'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u',
    'ф': 'f', 'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sch',
    'ъ': '', 'ы': 'y', 'ь': '', 'э': 'e', 'ю': 'yu', 'я': 'ya',
    '«': '', '»': '', '\u201C': '', '\u201D': '', '"': '',
  };
  return text
    .toLowerCase()
    .split('')
    .map(ch => map[ch] ?? ch)
    .join('')
    .replace(/[^a-z0-9\-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function generateLinks(item: { url: string; kp_id: string }, type: 'movie' | 'serial'): { label: string; url: string; primary?: boolean }[] {
  const links: { label: string; url: string; primary?: boolean }[] = [];

  const seriescastType = type === 'movie' ? 'movie' : 'show';
  links.push({
    label: 'SeriesCast',
    url: `https://seriescast.ru/${seriescastType}/${item.url.split('/').filter(Boolean).pop()}/`,
    primary: true,
  });

  if (item.kp_id) {
    const kpPath = type === 'movie' ? 'film' : 'series';
    links.push(
      { label: 'Кинопоиск', url: `https://kinopoisk.ru/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск Gold', url: `https://kinopoisk.gold/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск Film', url: `https://kinopoisk.film/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск GG', url: `https://kinopoisk.gg/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск CX', url: `https://kinopoisk.cx/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск K', url: `https://kinopoiskkk.ru/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск VIP', url: `https://kinopoisk.vip/${kpPath}/${item.kp_id}/` },
      { label: 'Кинопоиск CFD', url: `https://kinopoisk.cfd/${kpPath}/${item.kp_id}/` },
    );
  }

  return links;
}

export const ITEMS_PER_PAGE = 48;
