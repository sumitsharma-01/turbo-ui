export function formatTimeString(str: string): string {
  const [time, modifier] = str.split(" ") as [string, "AM" | "PM"];
  const [hoursStr, minutesStr] = time.split(":");

  const hours = parseInt(hoursStr, 10);
  const minutes = parseInt(minutesStr, 10);

  const hoursFormatted = String(hours).replace(/^0/, "");

  if (minutes === 0) {
    return `${hoursFormatted} ${modifier}`;
  }

  return `${hoursFormatted}:${minutes} ${modifier}`;
}

export function isCurrentTimeInRange({
  from,
  to,
}: {
  from: string;
  to: string;
}): boolean {
  const now = new Date();

  const toMinutes = (str: string): number => {
    const [time, modifier] = str.split(" ") as [string, "AM" | "PM"];
    const [hoursStr, minutesStr] = time.split(":");

    let hours = parseInt(hoursStr, 10);
    const minutes = parseInt(minutesStr, 10);

    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;

    return hours * 60 + minutes;
  };

  const fromMinutes = toMinutes(from);
  const toMinutesVal = toMinutes(to);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  if (fromMinutes <= toMinutesVal) {
    return nowMinutes >= fromMinutes && nowMinutes <= toMinutesVal;
  }

  return nowMinutes >= fromMinutes || nowMinutes <= toMinutesVal;
}

