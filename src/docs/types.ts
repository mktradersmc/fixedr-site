// Shape of a docs page (FXR-3988). Texts live in de.ts and en.ts with the same keys and order;
// index.ts compares them and stops the build when one language is ahead of the other.
export interface DocSection {
  /** Anchor, the same in both languages. */
  id: string;
  h: string;
  html: string;
}
export interface DocPage {
  title: string;
  /** Short name in the contents. */
  nav: string;
  description: string;
  /** Opening paragraph, or the „in short" box when `short` is used instead. */
  lead?: string;
  short?: string;
  /** Picture under the opening paragraph. */
  figure?: string;
  sections: DocSection[];
}
export type DocSlug =
  | 'one-trade-many-accounts' | 'warning-before-sending' | 'phone-app' | 'journal' | 'charts'
  | 'planning' | 'alerts' | 'metrics-in-r' | 'replay-and-backtest'
  | 'what-is-r' | 'rules-per-firm' | 'first-steps';
export type DocSet = Record<DocSlug, DocPage>;
export interface DocOverview { title: string; description: string; lead: string; html: string }
