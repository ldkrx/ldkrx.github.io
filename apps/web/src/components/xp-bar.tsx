import { useEffect, useState } from "react";
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress";

export type Age = {
  year: number;
  month?: number;
  date?: number;
};

export function Age({ year, month, date, now }: Age & { now: number }): number {
  const today = new Date(now);
  const birthDate = new Date(year, (month || 1) - 1, date || 1);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

export function AgeCountdown({ year, month, date, now: serverNow }: Age & { now: number }): number {
  const [now, setNow] = useState(() => new Date(serverNow));
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 50);
    return () => clearInterval(id);
  }, []);
  const birthDate = new Date(year, (month || 1) - 1, date || 1);
  let nextBirthday = new Date(now.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (nextBirthday <= now) {
    nextBirthday = new Date(now.getFullYear() + 1, birthDate.getMonth(), birthDate.getDate());
  }
  return nextBirthday.getTime() - now.getTime();
}

export function XPBar({ year, month, date, now }: Age & { now: number }) {
  const age = Age({ year, month, date, now });
  const countdownMs = AgeCountdown({ year, month, date, now });
  const totalMsInYear = 365 * 24 * 60 * 60 * 1000;
  const progress = ((totalMsInYear - countdownMs) / totalMsInYear) * 100;

  return (
    <Progress value={progress}>
      <ProgressLabel>
        Level {age} ({progress.toFixed(2)}%)
      </ProgressLabel>
      <ProgressValue>
        {() => `(${Math.floor(countdownMs / 1000)} more xp to level up)`}
      </ProgressValue>
    </Progress>
  );
}
