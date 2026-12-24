
export type ActivityStatus =
  | 'Назначено'
  | 'В работе'
  | 'Просрочено'
  | 'Выполнено'

// Структура мероприятия
export type Activity = {
  id: string
  resNumber: string
  receivedAt: string
  channel: string
  intakeLevel: string
  client: string
  contactPhone: string
  category: string
  objectAddress: string
  topic: string
  detailedTopic: string
  question: string
  frequency: string
  plannedActivity: string
  deadline: string
  extendedDeadline: string
  completedAt: string
  status: ActivityStatus
  personalAccount: string

  // Только для временных строк-заглушек
  isPlaceholder?: boolean
}

type ActivityColumn = {
  key: keyof Omit<Activity, 'id' | 'isPlaceholder'>
  title: string
}

type ActivitiesTableProps = {
  activities: Activity[]
}

// =====================================================
// 18 СТОЛБЦОВ ИЗ EXCEL
// key — название поля в данных
// title — название столбца на экране
// =====================================================

const columns: ActivityColumn[] = [
  {
    key: 'resNumber',
    title: 'Номер РЭС',
  },
  {
    key: 'receivedAt',
    title: 'Дата поступления',
  },
  {
    key: 'channel',
    title: 'Канал поступления',
  },
  {
    key: 'intakeLevel',
    title: 'Уровень поступления обращения',
  },
  {
    key: 'client',
    title: 'Клиент',
  },
  {
    key: 'contactPhone',
    title: 'Контактный телефон',
  },
  {
    key: 'category',
    title: 'Категория обращения',
  },
  {
    key: 'objectAddress',
    title: 'Адрес объекта',
  },
  {
    key: 'topic',
    title: 'Тематика обращения',
  },
  {
    key: 'detailedTopic',
    title: 'Подробная тематика обращения',
  },
  {
    key: 'question',
    title: 'Вопрос по тематике обращения',
  },
  {
    key: 'frequency',
    title: 'Периодичность обращения',
  },
  {
    key: 'plannedActivity',
    title: 'Запланированное мероприятие',
  },
  {
    key: 'deadline',
    title: 'Установленные сроки выполнения мероприятия',
  },
  {
    key: 'extendedDeadline',
    title: 'Срок выполнения мероприятия с учетом продления',
  },
  {
    key: 'completedAt',
    title: 'Фактическая дата выполнения мероприятия',
  },
  {
    key: 'status',
    title: 'Статус',
  },
  {
    key: 'personalAccount',
    title: 'Лицевой счет',
  },
]

// =====================================================
// ЦВЕТА СТАТУСОВ
// Используются только для настоящих строк.
// =====================================================

function getStatusClass(status: ActivityStatus) {
  switch (status) {
    case 'Выполнено':
      return 'bg-[#ddf4ec] text-[#118a69]'

    case 'Просрочено':
      return 'bg-[#ffe4e7] text-[#d83b48]'

    case 'Назначено':
      return 'bg-[#fff5d8] text-[#b97b08]'

    case 'В работе':
      return 'bg-[#dcebff] text-[#176bd4]'
  }
}

// =====================================================
// КОМПОНЕНТ ТАБЛИЦЫ
// Получает мероприятия через props.
// =====================================================

function ActivitiesTable({
  activities,
}: ActivitiesTableProps) {
  return (
    <section className="mt-[28px] min-w-0 overflow-hidden rounded-[9px] border border-[#284966] bg-[#0d2741]">

      {/* Заголовок таблицы */}
      <div className="flex h-[48px] items-center px-[15px]">
        <h2 className="text-[16px] font-semibold text-white">
          Мероприятия
        </h2>
      </div>

      {/* Горизонтальная и вертикальная прокрутка */}
      <div className="max-h-[600px] overflow-auto">

        <table className="w-max min-w-full table-auto border-collapse text-left">

          {/* Названия столбцов */}
          <thead className="sticky top-0 z-10 bg-[#173859]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  title={column.title}
                  className="h-[55px] min-w-[130px] max-w-[240px] whitespace-normal px-[10px] py-[8px] text-[11px] font-medium leading-[15px] text-[#dcebff]"
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>

          {/* Строки таблицы */}
          <tbody>
            {activities.map((activity, rowIndex) => (
              <tr
                key={activity.id}
                className={`h-[42px] border-b border-[#e0e8f0] ${
                  rowIndex % 2 === 0
                    ? 'bg-white'
                    : 'bg-[#f6f9fd]'
                }`}
              >

                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="max-w-[240px] whitespace-nowrap px-[10px] text-[11px] text-[#132a46]"
                  >

                    {/* Тестовые данные отображаем как xxxxx */}
                    {activity.isPlaceholder ? (
                      <span>xxxxx</span>
                    ) : column.key === 'status' ? (
                      <span
                        className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] text-[11px] font-medium ${getStatusClass(activity.status)}`}
                      >
                        <span>●</span>
                        {activity.status}
                      </span>
                    ) : (
                      <span
                        className="block truncate"
                        title={activity[column.key]}
                      >
                        {activity[column.key]}
                      </span>
                    )}

                  </td>
                ))}
              </tr>
            ))}

            {/* Нет результатов */}
            {activities.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-[80px] bg-white text-center text-[13px] text-[#55708d]"
                >
                  Мероприятия не найдены
                </td>
              </tr>
            )}

          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ActivitiesTable
