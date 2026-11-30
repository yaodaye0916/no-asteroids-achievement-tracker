export type AnalyticsEventName =
  | "achievement_checked"
  | "achievement_unchecked"
  | "achievement_search"
  | "achievement_filter"
  | "achievement_hint_open"
  | "progress_export"
  | "progress_import"
  | "guide_open";

type AnalyticsParameters = Record<string, string>;

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
};

export function trackAnalyticsEvent(event: AnalyticsEventName, parameters: AnalyticsParameters = {}) {
  if (typeof window === "undefined") return;
  const analyticsWindow = window as AnalyticsWindow;
  analyticsWindow.dataLayer ??= [];
  analyticsWindow.dataLayer.push({ event, ...parameters });
}
