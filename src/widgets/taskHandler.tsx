import React from 'react';
import type { WidgetTaskHandlerProps } from 'react-native-android-widget';
import { readWidgetData } from './data';
import { ExamWidget, StreakWidget, TodayWidget } from './Widgets';

export async function renderByName(name: string) {
  const d = await readWidgetData();
  switch (name) {
    case 'PadhaiToday': return <TodayWidget d={d} />;
    case 'PadhaiStreak': return <StreakWidget d={d} />;
    case 'PadhaiExam': return <ExamWidget d={d} />;
    default: return null;
  }
}

export async function widgetTaskHandler(props: WidgetTaskHandlerProps) {
  const name = props.widgetInfo.widgetName;
  switch (props.widgetAction) {
    case 'WIDGET_ADDED':
    case 'WIDGET_UPDATE':
    case 'WIDGET_RESIZED': {
      const el = await renderByName(name);
      if (el) props.renderWidget(el);
      break;
    }
    default:
      break;
  }
}
