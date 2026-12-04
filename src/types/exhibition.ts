export type Language = 'ar' | 'en';
export type HikawatiLanguage = 'ar' | 'en' | 'fr';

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

export interface ProductHotspot {
  id: string;
  /** Normalized 3D anchor in local model coordinates */
  position: [number, number, number];
  title: LocalizedText;
  detail: LocalizedText;
}

export interface TasteCreation {
  id: string;
  name: LocalizedText;
  arabicTitle: string;
  kind: 'heritage' | 'envisioned';
  shape: 'jar' | 'wheel' | 'bar' | 'tray';
  accentColor: string;
  essence: LocalizedText;
  image: string;
  detailImage?: string;
  backLabelImage?: string;
  hotspots: ProductHotspot[];
}

export interface BeyondStop {
  id: 'nablus' | 'crossing' | 'canada';
  label: LocalizedText;
  headline: LocalizedText;
  caption: LocalizedText;
  image: string;
  stamp?: string;
}

export interface ArchivalExhibit {
  id: string;
  title: LocalizedText;
  era: string;
  shortNote: LocalizedText;
  story: LocalizedText;
  image: string;
}

export type HikawatiActionType =
  | 'scroll:hero'
  | 'scroll:heritage'
  | 'scroll:craft'
  | 'scroll:taste'
  | 'scroll:beyond'
  | 'product:tahini-blanc'
  | 'product:pistachio-halawa'
  | 'product:qizha'
  | 'product:fluffy-halva'
  | 'product:halva-bars'
  | 'product:cocoa-no-sugar'
  | 'beyond:nablus'
  | 'beyond:canada';

export interface HikawatiAction {
  type: HikawatiActionType;
  label: string;
}

export interface HikawatiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode?: 'ai' | 'knowledge-fallback';
  action?: HikawatiAction;
  previewImage?: string;
  previewCaption?: string;
}
