
export type AppealStatus =
  | 'Назначено'
  | 'В работе'
  | 'Просрочено'
  | 'Выполнено'

// Структура обращения
export type Appeal = {
  id: string
  channel: string
  intakeLevel: string
  receivedAt: string
  registrationNumber: string
  applicantName: string
  issueAddress: string
  region: string
  locality: string
  street: string
  building: string
  phone: string
  email: string
  category: string
  topic: string
  detailedTopic: string
  question: string
  frequency: string
  resName: string
  responseDeadline: string
  postponedDeadline: string
  responseDate: string
  account: string

  // Служебное поле для фильтрации по вкладкам
  // В Excel среди 23 столбцов отдельного статуса нет
  status: AppealStatus
}

type AppealColumn = {
  key: keyof Appeal
  title: string
}

// 23 столбца из Excel
const columns: AppealColumn[] = [
  {
    key: 'id',
    title: 'Номер обращения',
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
    key: 'receivedAt',
    title: 'Дата поступления',
  },
  {
    key: 'registrationNumber',
    title: 'Регистрационный номер в АСУПТП',
  },
  {
    key: 'applicantName',
    title: 'Наименование заявителя',
  },
  {
    key: 'issueAddress',
    title:
      'Адрес объекта по которому возник вопрос/жалоба',
  },
  {
    key: 'region',
    title: 'Адрес объекта клиента: район, область',
  },
  {
    key: 'locality',
    title:
      'Адрес объекта клиента: населенный пункт',
  },
  {
    key: 'street',
    title: 'Адрес объекта клиента: Улица',
  },
  {
    key: 'building',
    title:
      'Адрес объекта клиента: №дома, корпус, квартира, строение',
  },
  {
    key: 'phone',
    title: 'Контактный телефон',
  },
  {
    key: 'email',
    title: 'E-mail',
  },
  {
    key: 'category',
    title: 'Категория обращения',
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
    key: 'resName',
    title: 'Наименование РЭС',
  },
  {
    key: 'responseDeadline',
    title: 'Установленный срок ответа',
  },
  {
    key: 'postponedDeadline',
    title: 'Перенесенный срок ответа, дата',
  },
  {
    key: 'responseDate',
    title:
      'Дата ответа потребителю (если ячейка пустая, значит ответа на обращение нет и мероприятие не создано)',
  },
  {
    key: 'account',
    title: 'Лицевой счет',
  },
]

type AppealsTableProps = {
  appeals: Appeal[]
}

function AppealsTable({ appeals }: AppealsTableProps) {
  return (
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

          {/* Заголовки 23 столбцов */}
          <thead className="sticky top-0 z-10 bg-[#173859]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  title={column.title}
                  className={`h-[55px] px-[10px] py-[8px] text-[11px] font-medium leading-[15px] text-[#dcebff] ${
                    column.key === 'responseDate'
                      ? 'min-w-[300px] max-w-[350px] whitespace-normal'
                      : 'min-w-[130px] max-w-[240px] whitespace-normal'
                  }`}
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>

          {/* Строки обращений */}
          <tbody>
            {appeals.map((appeal, rowIndex) => (
              <tr
                key={appeal.id}
                className={`h-[42px] border-b border-[#e0e8f0] ${
                  rowIndex % 2 === 0
                    ? 'bg-white'
                    : 'bg-[#f6f9fd]'
                }`}
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="max-w-[350px] whitespace-nowrap px-[10px] text-[11px] text-[#132a46]"
                  >
                    <span
                      className="block truncate"
                      title={appeal[column.key]}
                    >
                      {appeal[column.key]}
                    </span>
                  </td>
                ))}
              </tr>
            ))}

            {/* Если ничего не найдено */}
            {appeals.length === 0 && (
              <tr>
                <td
                  colSpan={columns.length}
                  className="h-[80px] bg-white text-center text-[13px] text-[#55708d]"
                >
                  Обращения не найдены
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AppealsTable
