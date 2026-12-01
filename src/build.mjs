/**
 * Setnik Web Static Site Generator CLI & build API.
 *
 * Usage:
 *   node src/build.mjs                                 # Live build from Supabase + setnik-listings
 *   node src/build.mjs --mock                          # Local dry-run with realistic mock data
 *   node src/build.mjs --mock --out dist --site-url https://setnikapp.github.io
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

import {
  DEFAULT_METROS,
  DEFAULT_SITE_URL,
  DEFAULT_WINDOW_DAYS,
  ELECTRONIC_GENRES,
  INDIE_DIY_GENRES,
  METROS,
  PRIORITY_METROS,
  getMetro,
  parseSiteUrl,
} from './config.mjs';
import { buildFaviconSvg, buildPlayerJs, buildStylesCss } from './assets.mjs';
import { combineAndFilterShows, fetchLiveListings, headlinerName, sameVenueName } from './fetch.mjs';
import {
  addDaysYmd,
  canonicalUrl,
  dayOfWeek,
  effectiveLocalYmd,
  effectiveShowDate,
  formatDayNum,
  formatLongDate,
  formatMonthShort,
  formatPrice,
  formatShortDate,
  formatShowTime,
  formatWeekdayShort,
  parseWallClock,
  safeWebUrl,
  slugify,
} from './html.mjs';
import { buildEventName } from './schema.mjs';
import { buildRobotsTxt, buildSitemapTxt, buildSitemapXml } from './sitemaps.mjs';
import {
  renderAreaHubPage,
  renderCityGenrePage,
  renderEdmWeekendHubPage,
  renderFreeWeekendHubPage,
  renderGenrePage,
  renderGenresIndexPage,
  renderHomePage,
  renderNotFoundPage,
  renderShowLeafPage,
  renderTonightHubPage,
  renderVenuePage,
  renderVenuesIndexPage,
  renderWeekendHubPage,
} from './templates.mjs';
import { buildSampleData } from '../data/sample-shows.mjs';

function writeOut(outDir, relPath, content) {
  const full = path.join(outDir, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
}

/** Determine the Fri–Sun weekend date range for a metro given `now` (with 5:00 AM rollover). */
function getWeekendRange(now, tz) {
  const today = effectiveLocalYmd(now, tz);
  const dow = dayOfWeek(today); // 0=Sun..6=Sat
  let start;
  let end;
  if (dow === 5) {
    start = today;
    end = addDaysYmd(today, 2);
  } else if (dow === 6) {
    start = today;
    end = addDaysYmd(today, 1);
  } else if (dow === 0) {
    start = today;
    end = today;
  } else {
    start = addDaysYmd(today, 5 - dow);
    end = addDaysYmd(start, 2);
  }
  const dateRangeLabel = start === end
    ? formatShortDate(start)
    : `${formatShortDate(start)} – ${formatShortDate(end)}`;
  return { start, end, dateRangeLabel };
}

function pickCanonicalVenueName(nameStats) {
  const entries = [...nameStats.entries()];
  entries.sort(([nameA, a], [nameB, b]) => {
    if (b.maxPriority !== a.maxPriority) return b.maxPriority - a.maxPriority;
    if (b.count !== a.count) return b.count - a.count;
    if (Number(b.hasPublicAddress) !== Number(a.hasPublicAddress)) {
      return Number(b.hasPublicAddress) - Number(a.hasPublicAddress);
    }
    const awkwardA = /['’]\s+/.test(nameA) ? 1 : 0;
    const awkwardB = /['’]\s+/.test(nameB) ? 1 : 0;
    if (awkwardA !== awkwardB) return awkwardA - awkwardB;
    if (nameA.length !== nameB.length) return nameA.length - nameB.length;
    return nameA.localeCompare(nameB, 'en');
  });
  return entries[0][0];
}

/**
 * Assign collision-safe canonical leaf paths (/shows/YYYY-MM-DD-venue-slug-headliner-slug/)
 * and unified /venues/ paths by clustering equivalent venue spellings per metro.
 */
export function assignRoutes(shows) {
  const usedLeafSlugs = new Set();
  const usedVenueSlugs = new Set();
  const clustersByMetro = new Map();
  const allClusters = [];

  const recordNameStat = (statsMap, rawName, show) => {
    const prev = statsMap.get(rawName) || { count: 0, maxPriority: 0, hasPublicAddress: false };
    prev.count += 1;
    prev.maxPriority = Math.max(prev.maxPriority, show.priority ?? 1);
    if (show.venue.addressVisibility === 'public' && show.venue.address) {
      prev.hasPublicAddress = true;
    }
    statsMap.set(rawName, prev);
  };

  // First pass: cluster equivalent venue spellings per metro (e.g. Pianos/Piano's, Beanfield Theatre/Théâtre Beanfield)
  const clusterForShow = new Map();
  for (const s of shows) {
    const metroId = s.venue.metro || 'nyc';
    const rawName = String(s.venue.name || '').trim();
    let metroClusters = clustersByMetro.get(metroId);
    if (!metroClusters) {
      metroClusters = [];
      clustersByMetro.set(metroId, metroClusters);
    }

    const matched = [];
    for (const c of metroClusters) {
      for (const existingName of c.nameStats.keys()) {
        if (sameVenueName(existingName, rawName)) {
          matched.push(c);
          break;
        }
      }
    }

    let target;
    if (matched.length === 0) {
      target = { metro: metroId, nameStats: new Map(), shows: [], canonicalName: rawName, slug: '' };
      metroClusters.push(target);
      allClusters.push(target);
    } else {
      target = matched[0];
      // Merge any transitively matched clusters into target
      for (let i = 1; i < matched.length; i++) {
        const other = matched[i];
        for (const [k, st] of other.nameStats.entries()) {
          const prev = target.nameStats.get(k);
          if (!prev) {
            target.nameStats.set(k, { ...st });
          } else {
            prev.count += st.count;
            prev.maxPriority = Math.max(prev.maxPriority, st.maxPriority);
            prev.hasPublicAddress = prev.hasPublicAddress || st.hasPublicAddress;
          }
        }
        for (const movedShow of other.shows) {
          target.shows.push(movedShow);
          clusterForShow.set(movedShow, target);
        }
        const mIdx = metroClusters.indexOf(other);
        if (mIdx !== -1) metroClusters.splice(mIdx, 1);
        const aIdx = allClusters.indexOf(other);
        if (aIdx !== -1) allClusters.splice(aIdx, 1);
      }
    }

    recordNameStat(target.nameStats, rawName, s);
    target.shows.push(s);
    clusterForShow.set(s, target);
  }

  // Assign one canonical display name & deterministic /venues/ slug per cluster
  for (const cluster of allClusters) {
    cluster.canonicalName = pickCanonicalVenueName(cluster.nameStats);
    const base = slugify(cluster.canonicalName, 48);
    let candidate = base;
    if (usedVenueSlugs.has(candidate)) {
      candidate = `${base}-${slugify(cluster.metro, 12)}`;
    }
    let n = 2;
    while (usedVenueSlugs.has(candidate)) {
      candidate = `${base}-${n++}`;
    }
    usedVenueSlugs.add(candidate);
    cluster.slug = candidate;
  }

  // Second pass: assign collision-safe show leaf slugs using canonical venue name & slug
  return shows.map((s) => {
    const wall = parseWallClock(s.startsAt);
    const datePart = wall ? wall.date : 'upcoming';
    const cluster = clusterForShow.get(s);
    const canonicalName = cluster.canonicalName;
    const venueSlug = cluster.slug;
    const headSlug = slugify(headlinerName(s) || s.title || 'show', 40);
    const baseSlug = `${datePart}-${slugify(canonicalName, 32)}-${headSlug}`;

    let leafSlug = baseSlug;
    let n = 2;
    while (usedLeafSlugs.has(leafSlug)) {
      leafSlug = `${baseSlug}-${n++}`;
    }
    usedLeafSlugs.add(leafSlug);

    return {
      ...s,
      venue: {
        ...s.venue,
        name: canonicalName,
      },
      slug: leafSlug,
      pagePath: `/shows/${leafSlug}/`,
      venueSlug,
      venuePath: `/venues/${venueSlug}/`,
    };
  });
}

function metroRank(metroId) {
  const idx = DEFAULT_METROS.indexOf(metroId);
  return idx >= 0 ? idx : 999;
}

/** Build all hyperlocal hubs (weekend hubs, metro/borough/city/neighborhood hubs, venues, genres). */
function buildCollections(routedShows, now) {
  const showsByMetro = new Map();
  for (const s of routedShows) {
    const mId = s.venue.metro || 'nyc';
    if (!showsByMetro.has(mId)) showsByMetro.set(mId, []);
    showsByMetro.get(mId).push(s);
  }

  // 1. Tonight & Weekend hubs + priority EDM/Free weekend sub-hubs + full per-metro JSON payloads
  const tonightHubs = [];
  const weekendHubs = [];
  const edmWeekendHubs = [];
  const freeWeekendHubs = [];
  const homeMetros = [];
  const metroPayloads = new Map();

  for (const [mId, list] of showsByMetro.entries()) {
    const metro = getMetro(mId);
    const today = effectiveLocalYmd(now, metro.tz);
    const tomorrow = addDaysYmd(today, 1);
    const weekEnd = addDaysYmd(today, 6);
    const nextWeekStart = addDaysYmd(today, 7);
    const nextWeekEnd = addDaysYmd(today, 13);
    const range = getWeekendRange(now, metro.tz);

    const tonightShows = [];
    const tomorrowShows = [];
    const wkShows = [];
    const serializedShows = [];

    for (const s of list) {
      const w = parseWallClock(s.startsAt);
      const d = w?.date || '';
      const nd = effectiveShowDate(s.startsAt) || d;
      const isTonight = Boolean(nd && nd === today);
      const isTomorrow = Boolean(nd && nd === tomorrow);
      const isWeekend = Boolean(nd && nd >= range.start && nd <= range.end);
      const isThisWeek = Boolean(nd && nd >= today && nd <= weekEnd);
      const isNextWeek = Boolean(nd && nd >= nextWeekStart && nd <= nextWeekEnd);
      s.isTonight = isTonight;
      s.isTomorrow = isTomorrow;
      s.isWeekend = isWeekend;
      s.isThisWeek = isThisWeek;
      s.isNextWeek = isNextWeek;
      if (isTonight) tonightShows.push(s);
      if (isTomorrow) tomorrowShows.push(s);
      if (isWeekend) wkShows.push(s);

      const acts = [...(s.acts || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      const headAct = acts[0] || null;
      const supports = s.title ? acts.map((a) => a.name) : acts.slice(1).map((a) => a.name);
      const supportsLine = supports.length ? `${s.title ? 'Featuring' : 'With'} ${supports.join(', ')}` : '';
      const directPreview = safeWebUrl(headAct?.previewUrl || s.previewUrl || null) || '';
      const deezerId = headAct?.links?.deezerArtistId ? String(headAct.links.deezerArtistId) : '';
      const venueLoc = s.venue.addressVisibility === 'public' && s.venue.address
        ? s.venue.address
        : [s.venue.neighborhood || s.venue.area, s.venue.city].filter(Boolean).join(', ');

      const item = {
        p: s.pagePath,
        sl: s.slug,
        n: buildEventName(s),
        hn: headAct?.name || buildEventName(s),
        sup: supportsLine,
        d,
        dl: d ? formatLongDate(d) : 'Upcoming',
        mo: d ? formatMonthShort(d) : '',
        dy: d ? formatDayNum(d) : '—',
        dw: d ? formatWeekdayShort(d) : '',
        t: formatShowTime(s),
        sa: s.startsAt || '',
        v: s.venue.name,
        vp: s.venuePath,
        nb: s.venue.neighborhood || s.venue.area || '',
        vl: venueLoc,
        m: metro.id,
        g: (s.genres || []).map((g) => [g, slugify(g, 40)]),
        pr: formatPrice(s.price),
        fr: s.price?.isFree ? 1 : 0,
        st: s.status === 'cancelled' ? 'cancelled' : (s.status === 'moved' ? 'moved' : ''),
        ts: new Date(s.startsAt).getTime() || 0,
        tn: isTonight ? 1 : 0,
        tm: isTomorrow ? 1 : 0,
        wk: isWeekend ? 1 : 0,
        tw: isThisWeek ? 1 : 0,
        nw: isNextWeek ? 1 : 0,
      };
      if (nd && nd !== d) item.nd = nd;
      if (directPreview) item.pv = directPreview;
      if (deezerId) item.dz = deezerId;
      serializedShows.push(item);
    }

    metroPayloads.set(metro.id, {
      metro: metro.id,
      tz: metro.tz,
      dates: {
        today,
        tomorrow,
        weekendStart: range.start,
        weekendEnd: range.end,
        weekEnd,
        nextWeekStart,
        nextWeekEnd,
      },
      shows: serializedShows,
    });

    const wkSlug = `${metro.slug}-shows-this-weekend`;
    weekendHubs.push({
      slug: wkSlug,
      path: `/${wkSlug}/`,
      metro,
      title: `${metro.shortName} Shows This Weekend`,
      shortTitle: `${metro.shortName} This Weekend`,
      dateRangeLabel: range.dateRangeLabel,
      shows: wkShows,
    });

    const tonightSlug = `${metro.slug}-concerts-tonight`;
    tonightHubs.push({
      slug: tonightSlug,
      path: `/${tonightSlug}/`,
      metro,
      title: `${metro.shortName} Concerts Tonight`,
      todayLabel: formatLongDate(today),
      todayShort: formatShortDate(today),
      weekendPath: `/${wkSlug}/`,
      shows: tonightShows,
      tomorrowShows,
    });

    if (PRIORITY_METROS.includes(metro.id)) {
      const edmSlug = `${metro.slug}-edm-this-weekend`;
      const freeSlug = `free-shows-${metro.slug}-this-weekend`;
      const isEdmShow = (s) => (s.genres || []).some((g) => ELECTRONIC_GENRES.has(g));
      const edmWeekendShows = wkShows.filter(isEdmShow);
      const edmUpcomingShows = list.filter((s) => !s.isWeekend && isEdmShow(s));
      const freeWeekendShows = wkShows.filter((s) => s.price?.isFree === true);
      const freeUpcomingShows = list.filter((s) => !s.isWeekend && s.price?.isFree === true);

      edmWeekendHubs.push({
        slug: edmSlug,
        path: `/${edmSlug}/`,
        metro,
        title: `${metro.shortName} EDM Shows This Weekend`,
        shortTitle: `${metro.shortName} EDM This Weekend`,
        dateRangeLabel: range.dateRangeLabel,
        weekendPath: `/${wkSlug}/`,
        tonightPath: `/${tonightSlug}/`,
        freeWeekendPath: `/${freeSlug}/`,
        shows: edmWeekendShows,
        upcomingShows: edmUpcomingShows,
      });

      freeWeekendHubs.push({
        slug: freeSlug,
        path: `/${freeSlug}/`,
        metro,
        title: `Free Shows in ${metro.shortName} This Weekend`,
        shortTitle: `Free ${metro.shortName} Shows`,
        dateRangeLabel: range.dateRangeLabel,
        weekendPath: `/${wkSlug}/`,
        tonightPath: `/${tonightSlug}/`,
        edmWeekendPath: `/${edmSlug}/`,
        shows: freeWeekendShows,
        upcomingShows: freeUpcomingShows,
      });
    }

    homeMetros.push({
      id: metro.id,
      slug: metro.slug,
      name: metro.name,
      shortName: metro.shortName,
      hubPath: `/${metro.slug}-live-music/`,
      tonightPath: `/${tonightSlug}/`,
      weekendPath: `/${wkSlug}/`,
      totalCount: list.length,
    });
  }
  tonightHubs.sort((a, b) => metroRank(a.metro.id) - metroRank(b.metro.id) || b.shows.length - a.shows.length);
  weekendHubs.sort((a, b) => metroRank(a.metro.id) - metroRank(b.metro.id) || b.shows.length - a.shows.length);
  edmWeekendHubs.sort((a, b) => metroRank(a.metro.id) - metroRank(b.metro.id) || b.shows.length - a.shows.length);
  freeWeekendHubs.sort((a, b) => metroRank(a.metro.id) - metroRank(b.metro.id) || b.shows.length - a.shows.length);
  homeMetros.sort((a, b) => metroRank(a.id) - metroRank(b.id) || b.totalCount - a.totalCount);

  // Initial SSR shows for homepage first paint & crawlers (default metro's This Week, fallback to upcoming)
  const defaultMetroId = homeMetros[0]?.id;
  const defaultList = defaultMetroId ? (showsByMetro.get(defaultMetroId) || []) : routedShows;
  const defaultThisWeek = defaultList.filter((s) => s.isThisWeek);
  const homeShows = (defaultThisWeek.length ? defaultThisWeek : defaultList).slice(0, 25);

  // 2. City / Borough / Neighborhood hubs (e.g. /nyc-live-music/, /brooklyn-live-music/, /jersey-city-live-music/)
  const areaMap = new Map();
  const addAreaHub = (keySlug, label, metro, showsList, priority) => {
    const slug = `${keySlug}-live-music`;
    const existing = areaMap.get(slug);
    if (!existing) {
      areaMap.set(slug, {
        slug,
        path: `/${slug}/`,
        label,
        metro,
        parentMetroPath: `/${metro.slug}-live-music/`,
        tonightPath: `/${metro.slug}-concerts-tonight/`,
        weekendPath: `/${metro.slug}-shows-this-weekend/`,
        priority,
        shows: [...showsList],
      });
    } else {
      const seenIds = new Set(existing.shows.map((x) => x.slug));
      for (const s of showsList) {
        if (!seenIds.has(s.slug)) existing.shows.push(s);
      }
    }
  };

  for (const [mId, list] of showsByMetro.entries()) {
    const metro = getMetro(mId);
    const isPriority = PRIORITY_METROS.includes(mId);
    // Metro-level hub (e.g. /nyc-live-music/, /la-live-music/, /chicago-live-music/)
    addAreaHub(metro.slug, metro.name, metro, list, 1);

    // Group by area (e.g. Brooklyn, Manhattan, Queens, North Jersey)
    const byArea = new Map();
    const byCity = new Map();
    const byNeighborhood = new Map();

    for (const s of list) {
      if (s.venue.area) {
        if (!byArea.has(s.venue.area)) byArea.set(s.venue.area, []);
        byArea.get(s.venue.area).push(s);
      }
      const cityName = String(s.venue.city || '').split(',')[0].trim();
      if (cityName) {
        if (!byCity.has(cityName)) byCity.set(cityName, []);
        byCity.get(cityName).push(s);
      }
      if (s.venue.neighborhood) {
        if (!byNeighborhood.has(s.venue.neighborhood)) byNeighborhood.set(s.venue.neighborhood, []);
        byNeighborhood.get(s.venue.neighborhood).push(s);
      }
    }

    // Boroughs / primary areas (require >= 2 shows across all metros to avoid thin 1-show suburb hubs)
    for (const [area, items] of byArea.entries()) {
      if (items.length < 2) continue;
      const aSlug = slugify(area, 40);
      if (aSlug === metro.slug || aSlug === slugify(metro.name, 40)) continue;
      addAreaHub(aSlug, area, metro, items, 2);
    }

    // Distinct cities (e.g. Jersey City in NYC metro; require >= 2 shows everywhere to prevent thin 1-show suburbs)
    for (const [cityName, items] of byCity.entries()) {
      if (items.length < 2) continue;
      const cSlug = slugify(cityName, 40);
      if (cSlug === metro.slug || cSlug === slugify(metro.name, 40) || cSlug === 'new-york') continue;
      if (areaMap.has(`${cSlug}-live-music`)) continue;
      addAreaHub(cSlug, cityName, metro, items, 3);
    }

    // High-density neighborhoods (>= 2 shows in priority metros, >= 3 elsewhere)
    const minNeighborhoodShows = isPriority ? 2 : 3;
    for (const [nb, items] of byNeighborhood.entries()) {
      if (items.length < minNeighborhoodShows) continue;
      const nSlug = slugify(nb, 40);
      if (nSlug === metro.slug || nSlug === slugify(metro.name, 40) || areaMap.has(`${nSlug}-live-music`)) continue;
      addAreaHub(nSlug, nb, metro, items, 4);
    }
  }

  const areaHubs = [...areaMap.values()].sort(
    (a, b) =>
      a.priority - b.priority ||
      metroRank(a.metro.id) - metroRank(b.metro.id) ||
      b.shows.length - a.shows.length ||
      a.label.localeCompare(b.label),
  );

  // Attach best matching areaHubPath to each show for breadcrumbs
  for (const s of routedShows) {
    const areaSlug = `${slugify(s.venue.area || '', 40)}-live-music`;
    const cityName = String(s.venue.city || '').split(',')[0].trim();
    const citySlug = `${slugify(cityName, 40)}-live-music`;
    const metroSlug = `${getMetro(s.venue.metro).slug}-live-music`;
    if (areaMap.has(areaSlug)) s.areaHubPath = areaMap.get(areaSlug).path;
    else if (areaMap.has(citySlug)) s.areaHubPath = areaMap.get(citySlug).path;
    else if (areaMap.has(metroSlug)) s.areaHubPath = areaMap.get(metroSlug).path;
  }

  // 3. Venue schedules (/venues/<venue-slug>/)
  const venueMap = new Map();
  for (const s of routedShows) {
    if (!venueMap.has(s.venueSlug)) {
      venueMap.set(s.venueSlug, {
        slug: s.venueSlug,
        path: s.venuePath,
        name: s.venue.name,
        area: s.venue.area,
        neighborhood: s.venue.neighborhood,
        city: s.venue.city,
        metro: getMetro(s.venue.metro),
        areaHubPath: s.areaHubPath,
        sampleVenue: s.venue,
        shows: [],
      });
    }
    const v = venueMap.get(s.venueSlug);
    v.shows.push(s);
    // Prefer a sample venue record that has a verified public street address
    if (s.venue.addressVisibility === 'public' && s.venue.address && !v.sampleVenue.address) {
      v.sampleVenue = s.venue;
    }
  }
  const venues = [...venueMap.values()].sort(
    (a, b) => b.shows.length - a.shows.length || metroRank(a.metro.id) - metroRank(b.metro.id) || a.name.localeCompare(b.name),
  );

  // 4. Genre clusters (/genres/<genre-slug>/)
  const genreMap = new Map();
  for (const s of routedShows) {
    for (const g of s.genres || []) {
      const gSlug = slugify(g, 40);
      if (!genreMap.has(gSlug)) {
        genreMap.set(gSlug, {
          slug: gSlug,
          path: `/genres/${gSlug}/`,
          name: g,
          shows: [],
        });
      }
      genreMap.get(gSlug).shows.push(s);
    }
  }
  const genres = [...genreMap.values()].sort(
    (a, b) => b.shows.length - a.shows.length || a.name.localeCompare(b.name),
  );

  // 5. City × Genre SEO hub pages (/{metro.slug}/{genre-slug}-shows/)
  // Require >= 2 shows in priority metros (NYC/LA/Chicago) and >= 3 elsewhere to avoid thin pages.
  const cityGenreHubs = [];
  for (const [mId, list] of showsByMetro.entries()) {
    const metro = getMetro(mId);
    const minShows = PRIORITY_METROS.includes(mId) ? 2 : 3;
    const byGenre = new Map();
    for (const s of list) {
      for (const g of s.genres || []) {
        const gSlug = slugify(g, 40);
        if (!byGenre.has(gSlug)) byGenre.set(gSlug, { name: g, slug: gSlug, shows: [] });
        byGenre.get(gSlug).shows.push(s);
      }
    }
    for (const gObj of byGenre.values()) {
      if (gObj.shows.length < minShows) continue;
      cityGenreHubs.push({
        slug: `${metro.slug}-${gObj.slug}-shows`,
        path: `/${metro.slug}/${gObj.slug}-shows/`,
        metro,
        genreName: gObj.name,
        genreSlug: gObj.slug,
        shows: gObj.shows,
      });
    }
  }
  cityGenreHubs.sort(
    (a, b) =>
      metroRank(a.metro.id) - metroRank(b.metro.id) ||
      b.shows.length - a.shows.length ||
      a.genreName.localeCompare(b.genreName),
  );

  return {
    tonightHubs,
    weekendHubs,
    edmWeekendHubs,
    freeWeekendHubs,
    areaHubs,
    venues,
    genres,
    cityGenreHubs,
    homeMetros,
    homeShows,
    metroPayloads,
  };
}

function showHasStaticPreview(show) {
  if (!show) return false;
  if (safeWebUrl(show.previewUrl)) return true;
  return (show.acts || []).some((a) => Boolean(safeWebUrl(a?.previewUrl)) || Boolean(a?.links?.deezerArtistId));
}

function previewCoverageBucket(list) {
  const total = list.length;
  const withPreview = list.filter(showHasStaticPreview).length;
  const pct = total > 0 ? Math.round((withPreview / total) * 1000) / 10 : 0;
  return { total, withPreview, pct };
}

/** Compute static preview / Deezer artist ID coverage overall and across key NYC genre slices. */
export function computePreviewCoverage(routedShows) {
  const list = Array.isArray(routedShows) ? routedShows : [];
  const nycShows = list.filter((s) => s.venue?.metro === 'nyc');
  const nycEdmShows = nycShows.filter((s) => (s.genres || []).some((g) => ELECTRONIC_GENRES.has(g)));
  const nycIndieDiyShows = nycShows.filter((s) => (s.genres || []).some((g) => INDIE_DIY_GENRES.has(g)));
  return {
    overall: previewCoverageBucket(list),
    nyc: previewCoverageBucket(nycShows),
    nycEdm: previewCoverageBucket(nycEdmShows),
    nycIndieDiy: previewCoverageBucket(nycIndieDiyShows),
  };
}

/** Build the complete static site into `outDir`. */
export async function buildSite({
  outDir = path.resolve(process.cwd(), 'dist'),
  staticDir = path.resolve(process.cwd(), 'static'),
  siteUrl: rawSiteUrl = process.env.SITE_URL || DEFAULT_SITE_URL,
  googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION || '',
  goatcounterCode = process.env.GOATCOUNTER_CODE || '',
  newsletterFormAction = process.env.NEWSLETTER_FORM_ACTION || '',
  metros = DEFAULT_METROS,
  windowDays = DEFAULT_WINDOW_DAYS,
  mock = false,
  customData = null,
  now = new Date(),
  log = console,
} = {}) {
  const { siteUrl, basePath } = parseSiteUrl(rawSiteUrl);
  const generatedDate = now.toISOString().slice(0, 10);

  // Clean output directory for a reproducible build
  fs.rmSync(outDir, { recursive: true, force: true });
  fs.mkdirSync(outDir, { recursive: true });

  // Copy any user-supplied passthrough files (e.g., static/.well-known/assetlinks.json or googleXXXX.html)
  if (staticDir && fs.existsSync(staticDir)) {
    fs.cpSync(staticDir, outDir, { recursive: true });
  }

  // Load shows from customData, mock generator, or live Supabase + setnik-listings
  let dataset;
  if (customData) {
    dataset = {
      shows: combineAndFilterShows(customData.shows || [], { now, windowDays }),
      flags: customData.flags || { jambaseEnabled: true, deezerEnabled: true },
      attribution: customData.attribution || [],
      warnings: customData.warnings || [],
    };
  } else if (mock) {
    const sample = buildSampleData(now);
    dataset = {
      ...sample,
      shows: combineAndFilterShows(sample.shows, { now, windowDays }),
    };
  } else {
    dataset = await fetchLiveListings({ metros, windowDays, now, log });
  }

  const routedShows = assignRoutes(dataset.shows);
  const {
    tonightHubs,
    weekendHubs,
    edmWeekendHubs,
    freeWeekendHubs,
    areaHubs,
    venues,
    genres,
    cityGenreHubs,
    homeMetros,
    homeShows,
    metroPayloads,
  } = buildCollections(routedShows, now);
  const previewCoverage = computePreviewCoverage(routedShows);

  const ctx = {
    siteUrl,
    basePath,
    generatedDate,
    googleSiteVerification: googleSiteVerification.trim(),
    goatcounterCode: String(goatcounterCode || '').trim().replace(/[^a-zA-Z0-9-]/g, ''),
    newsletterFormAction: safeWebUrl(newsletterFormAction) || '',
    flags: dataset.flags,
    attribution: dataset.attribution,
    primaryWeekendHub: weekendHubs[0] || null,
  };

  // Write static assets & complete per-metro JSON indices for zero-truncation homepage filtering
  writeOut(outDir, 'assets/styles.css', buildStylesCss());
  writeOut(outDir, 'assets/player.js', buildPlayerJs());
  writeOut(outDir, 'assets/favicon.svg', buildFaviconSvg());
  writeOut(outDir, '.nojekyll', '');
  for (const [mId, payload] of metroPayloads.entries()) {
    writeOut(outDir, path.join('data', `${mId}.json`), JSON.stringify(payload));
  }

  const sitemapEntries = [];
  const registerUrl = (relPath, priority, changefreq = 'daily') => {
    sitemapEntries.push({
      loc: canonicalUrl(siteUrl, relPath),
      lastmod: generatedDate,
      changefreq,
      priority,
    });
  };

  // 1. Homepage
  writeOut(
    outDir,
    'index.html',
    renderHomePage({ shows: routedShows, homeShows, homeMetros, weekendHubs, areaHubs, venues, genres }, ctx),
  );
  registerUrl('/', 1.0, 'daily');

  // 2. Weekend, Tonight, and Priority EDM/Free Weekend hub pages
  for (const hub of weekendHubs) {
    const relatedAreas = areaHubs.filter((a) => a.metro.id === hub.metro.id);
    writeOut(outDir, path.join(hub.slug, 'index.html'), renderWeekendHubPage(hub, relatedAreas, ctx));
    registerUrl(hub.path, PRIORITY_METROS.includes(hub.metro.id) ? 0.9 : 0.8, 'daily');
  }
  for (const hub of tonightHubs) {
    const relatedAreas = areaHubs.filter((a) => a.metro.id === hub.metro.id);
    writeOut(outDir, path.join(hub.slug, 'index.html'), renderTonightHubPage(hub, relatedAreas, ctx));
    registerUrl(hub.path, PRIORITY_METROS.includes(hub.metro.id) ? 0.9 : 0.8, 'daily');
  }
  for (const hub of edmWeekendHubs) {
    const relatedAreas = areaHubs.filter((a) => a.metro.id === hub.metro.id);
    writeOut(outDir, path.join(hub.slug, 'index.html'), renderEdmWeekendHubPage(hub, relatedAreas, ctx));
    registerUrl(hub.path, 0.9, 'daily');
  }
  for (const hub of freeWeekendHubs) {
    const relatedAreas = areaHubs.filter((a) => a.metro.id === hub.metro.id);
    writeOut(outDir, path.join(hub.slug, 'index.html'), renderFreeWeekendHubPage(hub, relatedAreas, ctx));
    registerUrl(hub.path, 0.9, 'daily');
  }

  // 3. City / Borough / Neighborhood hub pages
  for (const hub of areaHubs) {
    const siblings = areaHubs.filter((a) => a.slug !== hub.slug && a.metro.id === hub.metro.id).slice(0, 10);
    const hubVenueSlugs = new Set(hub.shows.map((s) => s.venueSlug));
    const hubVenues = venues.filter((v) => hubVenueSlugs.has(v.slug)).slice(0, 8);
    const metroGenres = hub.priority === 1
      ? cityGenreHubs.filter((cg) => cg.metro.id === hub.metro.id)
      : [];
    writeOut(outDir, path.join(hub.slug, 'index.html'), renderAreaHubPage(hub, siblings, hubVenues, ctx, metroGenres));
    registerUrl(hub.path, PRIORITY_METROS.includes(hub.metro.id) ? 0.8 : 0.7, 'daily');
  }

  // 4. Venue directory & individual venue schedule pages
  writeOut(outDir, path.join('venues', 'index.html'), renderVenuesIndexPage(venues, ctx));
  registerUrl('/venues/', 0.7, 'daily');
  for (const v of venues) {
    writeOut(outDir, path.join('venues', v.slug, 'index.html'), renderVenuePage(v, ctx));
    registerUrl(v.path, 0.7, 'daily');
  }

  // 5. Genre directory & individual genre hub pages
  writeOut(outDir, path.join('genres', 'index.html'), renderGenresIndexPage(genres, ctx));
  registerUrl('/genres/', 0.7, 'daily');
  for (const g of genres) {
    const matchingCityGenres = cityGenreHubs.filter((cg) => cg.genreSlug === g.slug);
    writeOut(outDir, path.join('genres', g.slug, 'index.html'), renderGenrePage(g, genres, ctx, matchingCityGenres));
    registerUrl(g.path, 0.7, 'daily');
  }

  // 5b. City × Genre SEO hub pages (/{metro.slug}/{genre-slug}-shows/)
  for (const cg of cityGenreHubs) {
    const siblingGenresInCity = cityGenreHubs.filter((other) => other.metro.id === cg.metro.id && other.genreSlug !== cg.genreSlug);
    const otherCitiesForGenre = cityGenreHubs.filter((other) => other.genreSlug === cg.genreSlug && other.metro.id !== cg.metro.id);
    writeOut(
      outDir,
      path.join(cg.metro.slug, `${cg.genreSlug}-shows`, 'index.html'),
      renderCityGenrePage(cg, siblingGenresInCity, otherCitiesForGenre, ctx),
    );
    registerUrl(cg.path, PRIORITY_METROS.includes(cg.metro.id) ? 0.8 : 0.7, 'daily');
  }

  // 6. Individual Show Leaf Pages (with gated MusicEvent JSON-LD)
  let musicEventSchemaCount = 0;
  let skippedSchemaCount = 0;
  for (const show of routedShows) {
    const showNightDate = effectiveShowDate(show.startsAt);
    const sameVenueShows = routedShows
      .filter((other) => other.slug !== show.slug && other.venueSlug === show.venueSlug)
      .slice(0, 5);
    const sameNightShows = routedShows
      .filter((other) => other.slug !== show.slug && other.venue.metro === show.venue.metro && effectiveShowDate(other.startsAt) === showNightDate)
      .slice(0, 5);

    const rendered = renderShowLeafPage(show, { sameVenueShows, sameNightShows }, ctx);
    if (rendered.hasMusicEventLd) musicEventSchemaCount++;
    else skippedSchemaCount++;

    writeOut(outDir, path.join('shows', show.slug, 'index.html'), rendered.html);
    registerUrl(show.pagePath, PRIORITY_METROS.includes(show.venue.metro) ? 0.8 : 0.7, 'daily');
  }

  // 7. 404 Page (excluded from sitemaps)
  writeOut(outDir, '404.html', renderNotFoundPage(ctx));

  // 8. robots.txt, sitemap.xml, sitemap.txt
  writeOut(outDir, 'robots.txt', buildRobotsTxt(siteUrl));
  writeOut(outDir, 'sitemap.xml', buildSitemapXml(sitemapEntries));
  writeOut(outDir, 'sitemap.txt', buildSitemapTxt(sitemapEntries));

  const summary = {
    outDir,
    siteUrl,
    basePath,
    generatedDate,
    totalShows: routedShows.length,
    musicEventSchemaCount,
    skippedSchemaCount,
    tonightHubCount: tonightHubs.length,
    weekendHubCount: weekendHubs.length,
    edmWeekendHubCount: edmWeekendHubs.length,
    freeWeekendHubCount: freeWeekendHubs.length,
    areaHubCount: areaHubs.length,
    venueCount: venues.length,
    genreCount: genres.length,
    cityGenreHubCount: cityGenreHubs.length,
    totalUrlsInSitemap: sitemapEntries.length,
    previewCoverage,
    warnings: dataset.warnings,
    flags: dataset.flags,
  };

  log.info?.(
    `[setnik-web] Built ${summary.totalUrlsInSitemap} pages into ${outDir} ` +
    `(${summary.totalShows} shows: ${summary.musicEventSchemaCount} with MusicEvent JSON-LD, ${summary.skippedSchemaCount} without street address; ` +
    `${summary.tonightHubCount} tonight hubs, ${summary.weekendHubCount} weekend hubs, ${summary.edmWeekendHubCount} EDM weekend hubs, ${summary.freeWeekendHubCount} free weekend hubs, ` +
    `${summary.areaHubCount} area hubs, ${summary.venueCount} venues, ${summary.genreCount} genres, ${summary.cityGenreHubCount} city×genre hubs).`,
  );
  log.info?.(
    `[setnik-web] Preview coverage (static previewUrl or deezerArtistId): ` +
    `overall ${previewCoverage.overall.withPreview}/${previewCoverage.overall.total} (${previewCoverage.overall.pct}%), ` +
    `NYC ${previewCoverage.nyc.withPreview}/${previewCoverage.nyc.total} (${previewCoverage.nyc.pct}%), ` +
    `NYC EDM ${previewCoverage.nycEdm.withPreview}/${previewCoverage.nycEdm.total} (${previewCoverage.nycEdm.pct}%), ` +
    `NYC Indie/DIY ${previewCoverage.nycIndieDiy.withPreview}/${previewCoverage.nycIndieDiy.total} (${previewCoverage.nycIndieDiy.pct}%).`,
  );

  return summary;
}

function parseCliArgs(argv) {
  const opts = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--mock' || a === '--sample') opts.mock = true;
    else if (a === '--out' && argv[i + 1]) opts.outDir = path.resolve(argv[++i]);
    else if (a === '--site-url' && argv[i + 1]) opts.siteUrl = argv[++i];
    else if (a === '--window-days' && argv[i + 1]) opts.windowDays = Number(argv[++i]);
    else if (a === '--now' && argv[i + 1]) opts.now = new Date(argv[++i]);
    else if (a === '--metros' && argv[i + 1]) {
      const val = argv[++i].trim();
      opts.metros = val.toLowerCase() === 'all'
        ? METROS.map((m) => m.id)
        : val.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    }
  }
  if (!opts.metros && process.env.SETNIK_METROS) {
    const val = process.env.SETNIK_METROS.trim();
    opts.metros = val.toLowerCase() === 'all'
      ? METROS.map((m) => m.id)
      : val.split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  }
  return opts;
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;
if (isMain) {
  buildSite(parseCliArgs(process.argv.slice(2))).catch((err) => {
    console.error('[setnik-web] Fatal build error:', err);
    process.exit(1);
  });
}
