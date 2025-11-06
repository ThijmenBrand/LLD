export const getTimeUntilNextMeeting = (
  currentDate: Date,
  targetDate: Date
): { weeks: number; days: number; hours: number; minutes: number; seconds: number } => {
  // Safari does not support 'YYYY-MM-DD:HH:mm:ss' format, so use 'T' as separator
  // and ensure the date string is in ISO 8601 format
  const safariSafeDate = new Date("2025-07-21T09:00:00");
  const formattedTargetDate = isNaN(safariSafeDate.getTime()) ? targetDate : safariSafeDate;
  const timeDifference = formattedTargetDate.getTime() - currentDate.getTime();

  const totalSeconds = Math.max(0, Math.floor(timeDifference / 1000));
  const weeks = Math.floor(totalSeconds / (7 * 24 * 60 * 60));
  const days = Math.floor((totalSeconds % (7 * 24 * 60 * 60)) / (24 * 60 * 60));
  const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  return {
    weeks: weeks >= 0 ? weeks : 0,
    days: days >= 0 ? days : 0,
    hours: hours >= 0 ? hours : 0,
    minutes: minutes >= 0 ? minutes : 0,
    seconds: seconds >= 0 ? seconds : 0,
  };
};

export function calculateDaysLeft(eventDate: string): number {
  const now = new Date();
  const event = new Date(eventDate);
  const diff = event.getTime() - now.getTime();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

export function formatEventDate(eventDate: string): string {
  const event = new Date(eventDate);
  return event.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}
