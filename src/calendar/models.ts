export interface HolidayEvent {
  month: number;
  day: number;
  name: string;
}

export interface PersonalEvent {
  month: number;
  day: number;
  emoji: string;
  name: string;
}

export interface BirthdayEvent extends PersonalEvent {}

export interface CalendarEvent {
  month: number;
  day: number;
  emoji: string;
}

export type MoonString = "🌑" | "🌓" | "🌕" | "🌗";

export interface MoonEvent {
  month: number;
  day: number;
  emoji: MoonString;
}

interface MiniMonth {
  days: number[];
  month: number;
  year: number;
  dayStartOffset: number;
  monthName: string;
}

export interface DayBox {
  dayNumber: number;

  isWeekend: boolean;
  isFromOtherMonth: boolean;
  isSunday: boolean;

  holidays: HolidayEvent[];
  personalEvents: PersonalEvent[];
  birthdayEvents: BirthdayEvent[];
  calendarEvents: CalendarEvent[];
  moonEvents: MoonEvent[];
}

export interface Week {
  weekNumberOfTheYear: number;
  days: DayBox[];
}

export interface CalendarPage {
  previousMonth: MiniMonth;
  nextMonth: MiniMonth;
  month: number;
  year: number;
  monthName: string;
  weeks: Week[];
}
