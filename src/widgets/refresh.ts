import { Platform } from 'react-native';
import { requestWidgetUpdate } from 'react-native-android-widget';
import { renderByName } from './taskHandler';

const NAMES = ['PadhaiToday', 'PadhaiStreak', 'PadhaiExam'];

/** Re-draws any widgets on the home screen from the latest saved state. */
export async function refreshWidgets(): Promise<void> {
  if (Platform.OS !== 'android') return;
  for (const widgetName of NAMES) {
    try {
      await requestWidgetUpdate({
        widgetName,
        renderWidget: () => renderByName(widgetName) as any,
        widgetNotFound: () => {}
      });
    } catch {
      /* no widget placed, or the module is unavailable — nothing to do */
    }
  }
}
