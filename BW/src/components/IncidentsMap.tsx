
import { useState } from 'react'

const filters = [
  { id: 'all', label: 'Все', count: 127 },
  { id: 'active', label: 'В работе', count: 41 },
  { id: 'completed', label: 'Выполнено', count: 77 },
]

function IncidentsMap() {
  // Какой фильтр сейчас выбран
  const [activeFilter, setActiveFilter] = useState('all')

  return (
    <section className="h-[445px] overflow-hidden rounded-[9px] border border-[#284966] bg-[#0d2741]">

      {/* Заголовок */}
      <div className="flex h-[44px] items-center px-[15px]">
        <h2 className="text-[16px] font-semibold text-[#f3f7ff]">
          Карта инцидентов
        </h2>
      </div>

      {/* Область карты */}
      <div className="relative h-[calc(100%-44px)] bg-[#777777]">

        {/* Переключатели фильтров */}
        <div className="absolute left-[8px] top-[8px] z-10 flex flex-wrap gap-[4px] rounded-full bg-white p-[5px] shadow-sm">

          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
              className={`flex items-center gap-[5px] rounded-full px-[10px] py-[5px] text-[11px] transition-colors ${
                activeFilter === filter.id
                  ? 'bg-[#1e78f0] text-white'
                  : 'bg-[#edf2f7] text-[#344861] hover:bg-[#dce7f3]'
              }`}
            >
              <span>{filter.label}</span>

              <span
                className={`rounded-full px-[5px] text-[10px] ${
                  activeFilter === filter.id
                    ? 'bg-white/20 text-white'
                    : 'bg-[#cbd5e1] text-[#344861]'
                }`}
              >
                {filter.count}
              </span>
            </button>
          ))}

        </div>

        {/* Место для будущей карты */}
        <div className="flex h-full items-center justify-center">
          <p className="text-[13px] text-white/70">
            Карта будет подключена позже
          </p>
        </div>

        {/* Визуальные кнопки масштабирования */}
        <div className="absolute bottom-[12px] right-[8px] flex flex-col overflow-hidden rounded-[5px] bg-white shadow-md">
          <button
            type="button"
            disabled
            title="Масштабирование будет доступно после подключения карты"
            className="h-[34px] w-[34px] border-b border-gray-200 text-[18px] text-[#344861] disabled:opacity-60"
          >
            +
          </button>

          <button
            type="button"
            disabled
            title="Масштабирование будет доступно после подключения карты"
            className="h-[34px] w-[34px] text-[20px] text-[#344861] disabled:opacity-60"
          >
            −
          </button>
        </div>

      </div>
    </section>
  )
}

export default IncidentsMap
