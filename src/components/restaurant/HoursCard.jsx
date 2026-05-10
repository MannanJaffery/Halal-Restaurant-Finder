import { Clock } from 'lucide-react'

function parseHours(hoursStr) {
  if (!hoursStr) return DEFAULT_HOURS
  const segments = hoursStr.split(',').map(s => s.trim())
  return segments.map(seg => {
    const dashIdx = seg.search(/\d{1,2}:\d{2}/)
    if (dashIdx === -1) return { days: seg, time: '—' }
    const days = seg.slice(0, dashIdx).replace(/-\s*$/, '').trim()
    const time = seg.slice(dashIdx).trim()
    return { days, time }
  })
}

const DEFAULT_HOURS = [
  { days: 'Mon – Thu', time: '11:00 – 21:00' },
  { days: 'Friday', time: '11:00 – 23:00' },
  { days: 'Sat – Sun', time: '12:00 – 22:00' },
]

export default function HoursCard({ restaurant }) {
  const rows = parseHours(restaurant.hours)

  const now = new Date()
  const dayOfWeek = now.getDay()
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6
  const isFriday = dayOfWeek === 5

  return (
    <div className="bg-surface rounded-2xl p-4 border border-gray-100">
      <div className="flex items-center gap-1.5 mb-3">
        <Clock className="w-3.5 h-3.5 text-primary" />
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Opening Hours</p>
      </div>

      <div className="space-y-2">
        {rows.map(({ days, time }, i) => {
          const isToday =
            (!isWeekend && !isFriday && i === 0) ||
            (isFriday && i === 1) ||
            (isWeekend && i === 2)

          return (
            <div
              key={i}
              className={`flex justify-between items-center rounded-lg px-2 py-1.5 ${
                isToday ? 'bg-primary/10' : ''
              }`}
            >
              <span className={`text-xs ${isToday ? 'font-semibold text-primary' : 'text-text-muted'}`}>
                {days}
              </span>
              <span className={`text-xs font-medium ${isToday ? 'text-primary' : 'text-text-dark'}`}>
                {time}
              </span>
            </div>
          )
        })}
      </div>

      {restaurant.phone && (
        <a
          href={`tel:${restaurant.phone}`}
          className="mt-3 block text-center text-xs text-primary font-medium hover:underline"
        >
          {restaurant.phone}
        </a>
      )}
    </div>
  )
}
