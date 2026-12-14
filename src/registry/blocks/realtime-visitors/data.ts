export interface Country {
  /** ISO 3166-1 alpha-2 code, matched against the map data. */
  code: string;
  name: string;
  lng: number;
  lat: number;
  visitors: number;
  /** Which side of the marker the label sits on, to keep neighbours apart. */
  label?: "top" | "bottom";
}

export interface Source {
  name: string;
  visitors: number;
}

interface VisitorChange {
  code: string;
  source: string;
  change: 1 | -1;
}

export const UPDATE_INTERVAL_MS = 3000;

const INITIAL_EVENTS = 104;

/** Hardcoded sample countries — replace with data from your API. */
const countries: Country[] = [
  {
    code: "US",
    name: "United States",
    lng: -98,
    lat: 39,
    visitors: 18,
    label: "bottom",
  },
  { code: "IN", name: "India", lng: 79, lat: 22, visitors: 13 },
  {
    code: "FR",
    name: "France",
    lng: 2.5,
    lat: 46.5,
    visitors: 9,
    label: "bottom",
  },
  { code: "BR", name: "Brazil", lng: -52, lat: -10, visitors: 8 },
  { code: "GB", name: "United Kingdom", lng: -2, lat: 54, visitors: 7 },
  { code: "JP", name: "Japan", lng: 138, lat: 36.5, visitors: 6 },
  { code: "NG", name: "Nigeria", lng: 8, lat: 9.5, visitors: 5 },
  { code: "CA", name: "Canada", lng: -106, lat: 57, visitors: 4 },
  {
    code: "AU",
    name: "Australia",
    lng: 134,
    lat: -25,
    visitors: 4,
    label: "bottom",
  },
  {
    code: "TR",
    name: "Türkiye",
    lng: 35,
    lat: 39,
    visitors: 3,
    label: "bottom",
  },
  {
    code: "SA",
    name: "Saudi Arabia",
    lng: 45,
    lat: 24,
    visitors: 3,
    label: "bottom",
  },
  { code: "ZA", name: "South Africa", lng: 24, lat: -29, visitors: 3 },
  { code: "ID", name: "Indonesia", lng: 114, lat: -1, visitors: 2 },
  { code: "AR", name: "Argentina", lng: -65, lat: -35, visitors: 2 },
];

const sources: Source[] = [
  { name: "Google", visitors: 31 },
  { name: "Direct", visitors: 22 },
  { name: "GitHub", visitors: 14 },
  { name: "X", visitors: 9 },
  { name: "Reddit", visitors: 5 },
  { name: "Hacker News", visitors: 4 },
  { name: "Newsletter", visitors: 2 },
];

/** Visitors coming and going, played in a loop — replace with your live data. */
const changes: VisitorChange[] = [
  { code: "FR", source: "Google", change: 1 },
  { code: "NG", source: "GitHub", change: 1 },
  { code: "GB", source: "Direct", change: -1 },
  { code: "IN", source: "Google", change: 1 },
  { code: "SA", source: "Reddit", change: 1 },
  { code: "FR", source: "Google", change: -1 },
  { code: "BR", source: "X", change: 1 },
  { code: "US", source: "Direct", change: 1 },
  { code: "IN", source: "Google", change: -1 },
  { code: "GB", source: "GitHub", change: 1 },
  { code: "NG", source: "GitHub", change: -1 },
  { code: "JP", source: "X", change: 1 },
  { code: "US", source: "GitHub", change: -1 },
  { code: "SA", source: "Reddit", change: -1 },
  { code: "BR", source: "X", change: -1 },
  { code: "JP", source: "X", change: -1 },
];

/** The dashboard's numbers after a given number of updates. */
export function getSnapshot(updates: number) {
  const played = changes.slice(0, updates % changes.length);

  return {
    visitorCount: countries.reduce(
      (total, { visitors }) => total + visitors,
      sumChanges(played),
    ),
    eventCount: INITIAL_EVENTS + updates,
    countries: countries
      .map((country) => ({
        ...country,
        visitors:
          country.visitors +
          sumChanges(played.filter(({ code }) => code === country.code)),
      }))
      .sort((a, b) => b.visitors - a.visitors),
    sources: sources
      .map((source) => ({
        ...source,
        visitors:
          source.visitors +
          sumChanges(played.filter((item) => item.source === source.name)),
      }))
      .sort((a, b) => b.visitors - a.visitors),
  };
}

function sumChanges(items: VisitorChange[]) {
  return items.reduce((total, { change }) => total + change, 0);
}

/** Turns a country code into its flag emoji. */
export function getFlag(code: string) {
  return String.fromCodePoint(
    ...Array.from(code, (letter) => 0x1f1a5 + letter.charCodeAt(0)),
  );
}

/** Sample avatars from a public API — swap in your own images. */
export function getAvatarUrl(code: string) {
  return `https://api.dicebear.com/9.x/notionists/svg?seed=${code}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,c1f0d0`;
}
