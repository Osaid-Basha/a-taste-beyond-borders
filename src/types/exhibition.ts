export type Language = 'ar' | 'en';

export type SceneId =
  | 'hero'
  | 'heritage'
  | 'craft'
  | 'taste'
  | 'beyond'
  | 'finale';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface NavLinkItem {
  id: SceneId;
  label: LocalizedText;
}

export interface CraftMoment {
  id: string;
  label: LocalizedText;
  headline: LocalizedText;
  caption: LocalizedText;
  image: string;
}

export interface TasteCreation {
  id: string;
  name: LocalizedText;
  arabicTitle: string;
  kind: 'heritage' | 'envisioned';
  essence: LocalizedText;
  image: string;
  detailImage?: string;
}

export interface BeyondStop {
  id: 'nablus' | 'crossing' | 'canada';
  label: LocalizedText;
  headline: LocalizedText;
  caption: LocalizedText;
  image: string;
  stamp?: string;
}
