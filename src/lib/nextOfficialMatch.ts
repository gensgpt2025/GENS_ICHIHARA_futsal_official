import type { ScheduleItem } from '@/types/schedule'

export function nextOfficialMatch(items: ScheduleItem[], now = new Date()) {
  const upcoming = items.filter((item) => {
    if (item.type !== 'league' || item.result) return false
    const cutoff = item.start ? item.start + ':59' : '23:59:59'
    return Date.parse(item.date + 'T' + cutoff + '+09:00') >= now.getTime()
  })
  return upcoming.sort((a, b) =>
    a.date.localeCompare(b.date) || (a.start ?? '24:00').localeCompare(b.start ?? '24:00')
  )[0]
}
