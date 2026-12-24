
import { useState } from 'react'

// Названия и ключи 16 столбцов
const columns = [
  {
    key: 'res',
    title: 'РЭС',
  },
  {
    key: 'applicantCategory',
    title: 'Категория заявителя(фл/юл)',
  },
  {
    key: 'applicantName',
    title: 'ФИО/Наименование заявителя',
  },
  {
    key: 'applicantPhone',
    title: 'Номер телефона заявителя',
  },
  {
    key: 'email',
    title: 'Эл.почта',
  },
  {
    key: 'objectName',
    title: 'Наименование объекта',
  },
  {
    key: 'supplyAddress',
    title: 'Адрес точки поставки(улица, № дома)',
  },
  {
    key: 'replacementReason',
    title: 'Причина замены установленного ИК(отсутствие/утрата/выход из строя/истечение МПИ)',
  },
  {
    key: 'voltage',
    title: 'Уровень напряжение, на котором подключен ИК, кВ',
  },
  {
    key: 'applicationNumber',
    title: '№ заявки АСУ ПТП',
  },
  {
    key: 'currentStatus',
    title: 'Текущий статус заявки',
  },
  {
    key: 'overdueDays',
    title: 'Количество просроченных дней по текущему статусу',
  },
  {
    key: 'daysSinceRequest',
    title: 'Колличество дней которое прошло с даты обращения',
  },
  {
    key: 'requestDate',
    title: 'Дата обращения(уведомления)',
  },
  {
    key: 'decision',
    title: 'Заявка принята/отклонена',
  },
  {
    key: 'cancellationStatus',
    title: 'Статус аннулирования',
  },
] as const

// Получаем тип ключей из columns
type ColumnKey = (typeof columns)[number]['key']

// Структура одной строки
export type AddressProgramRow = {
  id: number
} & Record<ColumnKey, string>

// Временные пустые строки
// Позже будут заменены данными из API
const initialRows: AddressProgramRow[] = Array.from(
  { length: 15 },
  (_, index) => {
    const emptyValues = Object.fromEntries(
      columns.map((column) => [column.key, ''])
    ) as Record<ColumnKey, string>

    return {
      id: index + 1,
      ...emptyValues,
    }
  }
)

// Вкладки фильтрации
const tabs = [
  { id: 'all', label: 'Все' },
  { id: 'active', label: 'В работе' },
  { id: 'overdue', label: 'Просроченные' },
  { id: 'completed', label: 'Выполненные' },
] as const

type TabId = (typeof tabs)[number]['id']

type AddressProgramTableProps = {
  rows?: AddressProgramRow[]
}

function AddressProgramTable({
  rows = initialRows,
}: AddressProgramTableProps) {
  const [search, setSearch] = useState('')
  const [activeTab, setActiveTab] = useState<TabId>('all')

  const query = search.trim().toLowerCase()

  // Фильтрация строк
  const filteredRows = rows.filter((row) => {

    // Поиск по всем 16 столбцам
    const matchesSearch = columns.some((column) =>
      row[column.key].toLowerCase().includes(query)
    )

    // Статус теперь определяется по имени поля,
    // а не по индексу массива
    const status = row.currentStatus

    const matchesTab =
      activeTab === 'all' ||
      (activeTab === 'active' &&
        status === 'В работе') ||
      (activeTab === 'overdue' &&
        status === 'Просрочено') ||
      (activeTab === 'completed' &&
        status === 'Выполнено')

    return matchesSearch && matchesTab
  })

  return (
    <div className="mt-[24px] min-w-0">

      {/* Вкладки фильтрации */}
      <div className="flex flex-wrap items-end gap-[16px]">

        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`h-[38px] px-[20px] text-[18px] transition-colors ${
              activeTab === tab.id
                ? 'rounded-t-[6px] border-b-[2px] border-[#2c8cff] bg-[#173859] text-white'
                : 'text-[#dcebff] hover:bg-[#173859]'
            }`}
          >
            {tab.label}
          </button>
        ))}

      </div>

      {/* Линия под вкладками */}
      <div className="h-px bg-[#284966]" />

      {/* Поле поиска */}
      <div className="relative mt-[16px]">

        <svg
          className="absolute left-[14px] top-1/2 -translate-y-1/2"
          width="17"
          height="17"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9cb5d2"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M16 16L21 21" />
        </svg>

        <input
          type="search"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Поиск по заявителям, объектам, адресам..."
          aria-label="Поиск по адресной программе"
          className="h-[38px] w-full rounded-[6px] border border-[#284966] bg-[#173859] pl-[40px] pr-[12px] text-[12px] text-white outline-none placeholder:text-[#8da8c4] focus:border-[#2c8cff]"
        />

      </div>

      {/* Таблица */}
      <section className="mt-[28px] min-w-0 overflow-hidden rounded-[9px] border border-[#284966] bg-[#0d2741]">

        {/* Заголовок таблицы */}
        <div className="flex h-[48px] items-center px-[15px]">
          <h2 className="text-[16px] font-semibold text-white">
            Обращения
          </h2>
        </div>

        {/* Горизонтальная и вертикальная прокрутка */}
        <div className="max-h-[600px] overflow-auto">

          <table className="w-max min-w-full table-auto border-collapse text-left">

            {/* Названия 16 столбцов */}
            <thead className="sticky top-0 z-10 bg-[#173859]">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    scope="col"
                    className="h-[42px] whitespace-nowrap px-[10px] text-[11px] font-medium text-[#dcebff]"
                  >
                    {column.title}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Строки таблицы */}
            <tbody>
              {filteredRows.map((row, rowIndex) => (
                <tr
                  key={row.id}
                  className={`h-[42px] border-b border-[#e0e8f0] ${
                    rowIndex % 2 === 0
                      ? 'bg-white'
                      : 'bg-[#f6f9fd]'
                  }`}
                >

                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="whitespace-nowrap px-[10px] text-[11px] text-[#132a46]"
                    >
                      {row[column.key]}
                    </td>
                  ))}

                </tr>
              ))}

              {/* Если строк нет */}
              {filteredRows.length === 0 && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="h-[80px] bg-white text-center text-[13px] text-[#55708d]"
                  >
                    Ничего не найдено
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </section>

    </div>
  )
}

export default AddressProgramTable
