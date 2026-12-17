import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import type { WidgetData } from './data';

const BG = '#145247';
const TRACK = '#2C6B5F';
const FILL = '#8FE0C8';
const TEXT = '#FFFFFF';
const SOFT = '#BFE3D8';
const OPEN = { clickAction: 'OPEN_APP' as const };

function Bar({ progress, width }: { progress: number; width: number }) {
  const w = Math.max(progress > 0 ? 6 : 0, Math.round(width * progress));
  return (
    <FlexWidget style={{ width, height: 8, backgroundColor: TRACK, borderRadius: 4 }}>
      <FlexWidget style={{ width: w, height: 8, backgroundColor: FILL, borderRadius: 4 }} />
    </FlexWidget>
  );
}

/** 4x2: today's time against the target, streak, exam countdown. */
export function TodayWidget({ d }: { d: WidgetData }) {
  return (
    <FlexWidget
      {...OPEN}
      style={{ height: 'match_parent', width: 'match_parent', backgroundColor: BG, borderRadius: 24, padding: 16, flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <FlexWidget style={{ width: 'match_parent', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <TextWidget text={`🔥 ${d.streakLabel}`} style={{ fontSize: 15, fontWeight: '700', color: TEXT }} />
        {d.examLine ? (
          <TextWidget text={d.examLine} maxLines={1} truncate="END" style={{ fontSize: 12, color: SOFT }} />
        ) : null}
      </FlexWidget>
      <FlexWidget style={{ flexDirection: 'row', alignItems: 'flex-end' }}>
        <TextWidget text={d.todayText} style={{ fontSize: 34, fontWeight: '800', color: TEXT }} />
        <TextWidget text={`  ${d.targetText}`} style={{ fontSize: 14, color: SOFT }} />
      </FlexWidget>
      <Bar progress={d.progress} width={280} />
    </FlexWidget>
  );
}

/** 2x2: the streak number and a progress bar for today. */
export function StreakWidget({ d }: { d: WidgetData }) {
  return (
    <FlexWidget
      {...OPEN}
      style={{ height: 'match_parent', width: 'match_parent', backgroundColor: BG, borderRadius: 24, padding: 14, flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center' }}
    >
      <TextWidget text="🔥" style={{ fontSize: 22 }} />
      <TextWidget text={String(d.streak)} style={{ fontSize: 40, fontWeight: '800', color: TEXT }} />
      <TextWidget text={d.streakLabel} style={{ fontSize: 12, color: SOFT }} />
      <Bar progress={d.progress} width={90} />
    </FlexWidget>
  );
}

/** 2x2: days to the exam. */
export function ExamWidget({ d }: { d: WidgetData }) {
  const has = d.examDays !== null;
  return (
    <FlexWidget
      {...OPEN}
      style={{ height: 'match_parent', width: 'match_parent', backgroundColor: BG, borderRadius: 24, padding: 14, flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
    >
      <TextWidget
        text={has ? String(Math.max(0, d.examDays as number)) : '—'}
        style={{ fontSize: 44, fontWeight: '800', color: TEXT }}
      />
      <TextWidget text={has ? d.daysLabel : (d.lang === 'hi' ? 'परीक्षा चुनें' : 'Set an exam')} style={{ fontSize: 12, color: SOFT }} />
      {d.examName ? (
        <TextWidget text={d.examName} maxLines={1} truncate="END" style={{ fontSize: 12, fontWeight: '700', color: TEXT }} />
      ) : null}
    </FlexWidget>
  );
}
