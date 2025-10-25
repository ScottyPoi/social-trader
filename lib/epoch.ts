export function epochFromDate(d: Date, minutes = 30) {
  const ms = d.getTime();
  const size = minutes * 60_000;
  return Math.floor(ms / size);
}

export function epochWindow(epoch: number, minutes = 30) {
  const start = new Date(epoch * minutes * 60_000);
  const end = new Date((epoch + 1) * minutes * 60_000);
  return { start, end };
}


