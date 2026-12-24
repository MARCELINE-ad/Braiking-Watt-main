
import { useEffect, useState } from 'react'
import bannerImage from '../assets/dashboard-banner.png'
import IncidentStats from '../components/IncidentStats'
import IncidentsMap from '../components/IncidentsMap'
import RecentIncidents from '../components/RecentIncidents'
// Временные данные погоды
const weather = {
  temperature: 12,
  city: 'Москва',
}

function DashboardPage() {
  const [now, setNow] = useState(new Date())

  // Обновление часов каждую секунду
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const date = now.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const time = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  })

  const weekday = now.toLocaleDateString('ru-RU', {
    weekday: 'long',
  })

  return (
    <div className="min-h-full">

      {/* Верхний баннер */}
      <section className="relative h-[170px] overflow-hidden rounded-[10px]">

        {/* Фоновое изображение */}
        <img
          src={bannerImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Содержимое баннера */}
        <div className="relative z-10 flex h-full items-center justify-between gap-[24px] px-[46px]">

          {/* Заголовок и описание */}
          <div className="min-w-0">
            <h1 className="text-[29px] font-bold leading-[39px] text-white">
              Система взаимодействия с клиентами
            </h1>

            <p className="mt-[2px] text-[15px] leading-[21px] text-white/95">
              Контроль инцидентов, автоматизация отчетности и
              эффективное управление
              <br />
              процессами на предприятии.
            </p>
          </div>

          {/* Дата, время и погода */}
          <div className="flex shrink-0 items-center gap-[48px] text-white">

            {/* Часы */}
            <div className="text-left">
              <p className="text-[12px] text-[#dcebff]">
                {date}
              </p>

              <p className="text-[31px] font-semibold leading-[42px]">
                {time}
              </p>

              <p className="text-[12px] capitalize text-[#dcebff]">
                {weekday}
              </p>
            </div>

            {/* Погода */}
            <div className="flex items-center gap-[8px]">

              {/* Иконка облака */}
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M7 18H18A4 4 0 0 0 18 10H17.8A6 6 0 0 0 6.2 9.4A4.4 4.4 0 0 0 7 18Z"
                  fill="white"
                />
              </svg>

              <div>
                <p className="text-[25px] font-semibold leading-[34px]">
                  {weather.temperature > 0 ? '+' : ''}
                  {weather.temperature}°
                </p>

                <p className="text-[12px] text-[#dcebff]">
                  {weather.city}
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Статистика инцидентов */}
      <IncidentStats />

      {/* Карта инцидентов */}
      <div className="mt-[30px] grid grid-cols-1 gap-[20px] xl:grid-cols-2">
        <IncidentsMap />
        <RecentIncidents />
      </div>

    </div>
  )
}

export default DashboardPage
