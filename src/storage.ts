import AsyncStorage from '@react-native-async-storage/async-storage';

export type Session = {
  id: string;
  name: string;
  date: string; // ISO string
  calories: number;
  seconds: number;
  reps: number;
  detail?: string; // e.g. "36 reps" or "01:30 active"
};

export async function getHistory(): Promise<Session[]> {
  try {
    const raw = await AsyncStorage.getItem('history');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function addSession(session: Session) {
  const list = await getHistory();
  list.unshift(session);
  await AsyncStorage.setItem('history', JSON.stringify(list));
}

export const TARGET_MIN = 50;
export const TARGET_MAX = 5000;
const clampTarget = (n: number) => Math.min(Math.max(Math.round(n) || 500, TARGET_MIN), TARGET_MAX);

export async function getTarget(): Promise<number> {
  const v = await AsyncStorage.getItem('calorieTarget');
  return v ? clampTarget(Number(v)) : 500;
}

export async function setTarget(n: number) {
  await AsyncStorage.setItem('calorieTarget', String(clampTarget(n)));
}

export const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

export const fmtTime = (sec: number) =>
  `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;