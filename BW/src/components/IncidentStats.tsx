
import documentIcon from '../assets/icons/stats-document.svg'
import workIcon from '../assets/icons/stats-work.svg'
import timerIcon from '../assets/icons/stats-timer.svg'

type StatItem = {
  title: string
  value: number
  trend: string
  description: string
  color: string
  trendColor: string
  icon?: string
}

const stats: StatItem[] = [
  {
    title: 'Всего инцидентов',
    value: 127,
    trend: '↑ 12%',
    description: '+14 за неделю',
    color: '#496b96',
    trendColor: '#40c6a0',
    icon: documentIcon,
  },
  {
    title: 'В работе',
    value: 41,
    trend: '↑ 8%',
    description: 'Требуют выполнения',
    color: '#1e78f0',
    trendColor: '#40c6a0',
    icon: workIcon,
  },
  {
    title: 'Просрочено',
    value: 9,
    trend: '↑ 3%',
    description: 'Требуют внимания',
    color: '#ef4e5c',
    trendColor: '#ef4e5c',
    icon: timerIcon,
  },
  {
    title: 'Выполнено (мес.)',
    value: 77,
    trend: '↑ 24%',
    description: '+15 к прошлому месяцу',
    color: '#40c6a0',
    trendColor: '#40c6a0',
  },
]

function IncidentStats() {
  return (
    <section className="mt-[23px] grid grid-cols-1 gap-[20px] md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="flex h-[100px] min-w-0 items-start rounded-[9px] border border-[#284966] bg-[#0d2741] p-[13px]"
        >
          {/* Цветной квадрат с иконкой */}
          <div
            className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[7px]"
            style={{ backgroundColor: item.color }}
          >
            {item.icon ? (
              <img
                src={item.icon}
                alt=""
                className="h-[24px] w-[24px]"
              />
            ) : (
              <span className="text-[23px] font-medium text-white">
                ✓
              </span>
            )}
          </div>

          {/* Статистика */}
          <div className="ml-[23px] min-w-0">
            <p className="text-[13px] font-medium leading-[18px] text-[#dcebff]">
              {item.title}
            </p>

            <div className="mt-[5px] flex items-start gap-[18px]">
              <p className="text-[27px] font-semibold leading-[36px] text-white">
                {item.value}
              </p>

              <div className="pt-[3px]">
                <p
                  className="text-[12px] font-semibold leading-[16px]"
                  style={{ color: item.trendColor }}
                >
                  {item.trend}
                </p>

                <p className="mt-[7px] text-[10px] leading-[14px] text-[#9cb5d2]">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default IncidentStats
