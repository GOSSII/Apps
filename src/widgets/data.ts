import AsyncStorage from '@react-native-async-storage/async-storage';
import type { AppState } from '../types';
import type { Lang } from '../i18n';
import { translate } from '../i18n';
import { dayKey, daysUntil } from '../lib/dates';
import { currentStreak, dayTotals } from '../lib/stats';
import { humanDuration } from '../lib/format';

const KEY = 'padhai-streak:v1';

export type WidgetData = {
  streak: number;
  todaySeconds: number;
  targetSeconds: number;
  progress: number;
  todayText: string;
  targetText: string;
  streakLabel: string;
  examLine: string | null;
  examDays: number | null;
  examName: string | null;
  daysLabel: string;
  lang: Lang;
  empty: boolean;
};

/** Reads the app's own saved state straight from storage, because a widget
 *  refresh can run while the app itself is not open. */
export async function readWidgetData(): Promise<WidgetData> {
  let s: Partial<AppState> = {};
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) s = JSON.parse(raw);
  } catch {
    /* an unreadable save shows an empty widget rather than crashing it */
  }
  const lang: Lang = s.lang === 'hi' ? 'hi' : 'en';
  const sessions = s.sessions ?? [];
  const targetSeconds = (s.dailyTargetMinutes ?? 240) * 60;
  const totals = dayTotals(sessions);
  const todaySeconds = totals[dayKey()] || 0;
  const streak = currentStreak(totals, targetSeconds);

  let examLine: string | null = null;
  let examDays: number | null = null;
  let examName: string | null = null;
  if (s.exam) {
    const n = daysUntil(s.exam.date);
    examDays = n;
    examName = s.exam.name;
    examLine =
      n > 1 ? translate(lang, 'examIn', { name: s.exam.name, n })
      : n === 1 ? translate(lang, 'examTomorrow', { name: s.exam.name })
      : n === 0 ? translate(lang, 'examToday', { name: s.exam.name })
      : translate(lang, 'examPast', { name: s.exam.name, n: -n });
  }

  return {
    streak,
    todaySeconds,
    targetSeconds,
    progress: Math.min(1, targetSeconds ? todaySeconds / targetSeconds : 0),
    todayText: humanDuration(todaySeconds, lang),
    targetText: translate(lang, 'ofTarget', { target: humanDuration(targetSeconds, lang) }),
    streakLabel: streak === 0
      ? translate(lang, 'noStreak')
      : translate(lang, streak === 1 ? 'streakDays' : 'streakDaysPlural', { n: streak }),
    examLine,
    examDays,
    examName,
    daysLabel: lang === 'hi' ? 'दिन बाकी' : 'days left',
    lang,
    empty: !s.subjects || s.subjects.length === 0
  };
}
