export type Language = 'tr' | 'en' | 'fi';

export type ProfileId = 'green_alert' | 'turtle_truth' | 'shellraiser';

export type LevelNumber = 1 | 2 | 3 | 4 | 5 | 6;

export type ScreenPhase =
  | 'start'
  | 'announce'
  | 'profile'
  | 'level_intro'
  | 'level_select'
  | 'level_preview'
  | 'level_feedback'
  | 'level_badge'
  | 'level_map'
  | 'counting'
  | 'victory';

export interface OptionItem {
  id: string;
  label: Record<Language, string>;
  /** Higher weight means stronger disinformation / viral manipulation effect */
  weight: number;
  tag: 'strong' | 'medium' | 'weak';
}

export interface LevelConfig {
  id: LevelNumber;
  tacticKey: string;
  tacticName: Record<Language, string>;
  introTitle: Record<Language, string>;
  introBody: Record<Language, string>;
  selectPrompt: Record<Language, string>;
  requiredCount: number;
  actionButtonLabel: Record<Language, string>;
  maxPoints: number;
  takeaway: Record<Language, string>;
  resaidTag: Record<Language, string>;
  options: OptionItem[];
}

export interface ProfileOption {
  id: ProfileId;
  name: Record<Language, string>;
  handle: string;
  tagline: Record<Language, string>;
  accent: string;
}

export interface ResaidVideo {
  id: string;
  title: Record<Language, string>;
  url: string;
  tag: Record<Language, string>;
}
