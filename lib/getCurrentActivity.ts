import { format, parse, isWithinInterval, isSameDay } from 'date-fns';
import itineraryData from '@/data/itinerary.json';

export interface Activity {
  time: string;
  endTime: string;
  location: string;
  description: string;
}

export interface DaySchedule {
  date: string;
  activities: Activity[];
}

export interface CurrentActivity {
  activity: Activity | null;
  nextActivity: Activity | null;
  daySchedule: DaySchedule | null;
  isActive: boolean;
}

export function getCurrentActivity(now: Date = new Date()): CurrentActivity {
  const schedule = itineraryData.schedule as DaySchedule[];
  
  // Find today's schedule
  const todaySchedule = schedule.find((day) => {
    const dayDate = parse(day.date, 'yyyy-MM-dd', new Date());
    return isSameDay(dayDate, now);
  });

  if (!todaySchedule) {
    return {
      activity: null,
      nextActivity: null,
      daySchedule: null,
      isActive: false,
    };
  }

  // Find current activity and next activity
  const currentTime = format(now, 'HH:mm');
  let currentActivity: Activity | null = null;
  let nextActivity: Activity | null = null;
  
  for (let i = 0; i < todaySchedule.activities.length; i++) {
    const activity = todaySchedule.activities[i];
    
    // Check if this is the current activity
    if (currentTime >= activity.time && currentTime <= activity.endTime) {
      currentActivity = activity;
      // Get next activity if it exists
      if (i + 1 < todaySchedule.activities.length) {
        nextActivity = todaySchedule.activities[i + 1];
      }
      return {
        activity: currentActivity,
        nextActivity,
        daySchedule: todaySchedule,
        isActive: true,
      };
    }
    
    // If current time is before this activity, it's the next one
    if (currentTime < activity.time) {
      nextActivity = activity;
      break; // Found the next activity, stop looking
    }
  }

  // No active activity, but we have a schedule for today
  return {
    activity: null,
    nextActivity,
    daySchedule: todaySchedule,
    isActive: false,
  };
}

export function getAllSchedule(): DaySchedule[] {
  return itineraryData.schedule as DaySchedule[];
}

export function formatActivityTime(time: string): string {
  try {
    const parsed = parse(time, 'HH:mm', new Date());
    return format(parsed, 'h:mm a');
  } catch {
    return time;
  }
}

