// Reads iCal feeds and returns booked ranges [{start,end}] (end = check-out day, exclusive)
export async function getBooked() {
  const urls = [process.env.AIRBNB_ICAL, process.env.BOOKING_ICAL, process.env.EXTRA_ICAL].filter(Boolean);
  const out = [];
  for (const u of urls) {
    try {
      const r = await fetch(u, { next: { revalidate: 1800 } });
      if (!r.ok) continue;
      const t = (await r.text()).replace(/\r?\n[ \t]/g, '');
      for (const ev of t.split('BEGIN:VEVENT').slice(1)) {
        const s = ev.match(/DTSTART[^:]*:(\d{4})(\d{2})(\d{2})/);
        const e = ev.match(/DTEND[^:]*:(\d{4})(\d{2})(\d{2})/);
        if (s && e) out.push({ start: `${s[1]}-${s[2]}-${s[3]}`, end: `${e[1]}-${e[2]}-${e[3]}` });
      }
    } catch (e) {}
  }
  return out;
}
