
import { Link } from 'react-router-dom'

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
    title:
      'Причина замены установленного ИК(отсутствие/утрата/выход из строя/истечение МПИ)',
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

// Тип ключей столбцов
type ColumnKey = (typeof columns)[number]['key']

// Структура одной строки
export type RecentIncidentRow = {
  id: number
} & Record<ColumnKey, string>

// Временные пустые строки
// Позже данные будут загружаться через API
const initialRows: RecentIncidentRow[] = Array.from(
  { length: 5 },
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

type RecentIncidentsProps = {
  rows?: RecentIncidentRow[]
}

function RecentIncidents({
  rows = initialRows,
}: RecentIncidentsProps) {
  return (
    <section className="min-w-0 overflow-hidden rounded-[9px] border border-[#284966] bg-[#0d2741]">

      {/* Заголовок и ссылка */}
      <div className="flex h-[45px] items-center justify-between gap-[12px] px-[15px]">

        <h2 className="text-[16px] font-semibold text-white">
          Последние инциденты
        </h2>

        <Link
          to="/address-program"
          className="shrink-0 text-[12px] font-medium text-[#59a9ff] transition-colors hover:text-[#90c8ff]"
        >
          Все инциденты →
        </Link>

      </div>

      {/* Горизонтальная и вертикальная прокрутка */}
      <div className="max-h-[400px] overflow-auto">

        <table className="w-max min-w-full table-auto border-collapse text-left">

          {/* Заголовки 16 столбцов */}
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
            {rows.map((row, rowIndex) => (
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

            {/* Если данных нет */}
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-[80px] bg-white text-center text-[13px] text-[#55708d]"
                >
                  Инциденты не найдены
                </td>
              </tr>
            )}

          </tbody>

        </table>
      </div>

    </section>
  )
}

export default RecentIncidents
