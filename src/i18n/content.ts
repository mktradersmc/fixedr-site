// Language selectors for the data-driven content (FXR-3379): one call site per list,
// so no page decides on its own which language file it reads.
import { BANNER_LANES, FEATURE_PAGES, type BannerLane, type FeaturePageRef } from '../content/produktnavigation';
import { BANNER_LANES_DE, FEATURE_PAGES_DE } from '../content/produktnavigation.de';
import { SEITEN, type Produktseite } from '../content/produktseiten';
import { SEITEN_DE } from '../content/produktseiten.de';
import type { Lang } from './index';

export const featurePages = (lang: Lang): FeaturePageRef[] => (lang === 'de' ? FEATURE_PAGES_DE : FEATURE_PAGES);
export const bannerLanes = (lang: Lang): BannerLane[] => (lang === 'de' ? BANNER_LANES_DE : BANNER_LANES);
export const productPages = (lang: Lang): Record<string, Produktseite> => (lang === 'de' ? SEITEN_DE : SEITEN);

/** Lane label per page slug, for the hub tiles on /product. */
export const laneOf = (lang: Lang): Record<string, string> =>
  Object.fromEntries(featurePages(lang).map((p) => [p.slug, p.lane]));

/** One line per page: the text of the first banner item that points to it. */
export const lineOf = (lang: Lang): Record<string, string> =>
  Object.fromEntries(
    featurePages(lang).map((p) => [
      p.slug,
      bannerLanes(lang).flatMap((lane) => lane.items).find((item) => item.slug === p.slug)?.text ?? '',
    ]),
  );
