function getUtcTimestamp(year: number, month:number, day:number, timezone:string):number{
    const target = Date.UTC(year, month - 1, day)
    const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    })

    const parts = formatter.formatToParts(new Date(target))
    const values = Object.fromEntries(
    parts.map((part) => [part.type, Number(part.value)])
  );

    const reconstructed = Date.UTC(
    values.year,
    values.month - 1,
    values.day,
    values.hour,
    values.minute,
    values.second
  );

 
  return target - (reconstructed - target);
}

export function getSiteDateRange(date: Date, timezone: string) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const fromUtc = getUtcTimestamp(year, month, day, timezone);

  const nextDay = new Date(year, month - 1, day + 1);

  const nextDayUtc = getUtcTimestamp(
    nextDay.getFullYear(),
    nextDay.getMonth() + 1,
    nextDay.getDate(),
    timezone
  );

  return {
    fromUtc,
    toUtc: nextDayUtc - 1,
  };
}

