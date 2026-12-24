
import { useState } from 'react'
import { Link } from 'react-router-dom'

import AppealsTable, {
  type Appeal,
} from '../components/AppealsTable'

// Временные строки-заглушки
// Позже заменим данными из FastAPI и PostgreSQL
const mockStatuses: Appeal['status'][] = [
  'В работе',
  'Просрочено',
  'Выполнено',
  'Назначено',
  'В работе',
]

const appeals: Appeal[] = mockStatuses.map((status, index) => ({
  id: `xxxxxxx-${index + 1}`,
  channel: 'xxxxxxx',
  intakeLevel: 'xxxxxxx',
  receivedAt: 'xxxxxxx',
  registrationNumber: 'xxxxxxx',
  applicantName: 'xxxxxxx',
  issueAddress: 'xxxxxxx',
  region: 'xxxxxxx',
  locality: 'xxxxxxx',
  street: 'xxxxxxx',
  building: 'xxxxxxx',
  phone: 'xxxxxxx',
  email: 'xxxxxxx',
  category: 'xxxxxxx',
  topic: 'xxxxxxx',
  detailedTopic: 'xxxxxxx',
  question: 'xxxxxxx',
  frequency: 'xxxxxxx',
  resName: 'xxxxxxx',
  responseDeadline: 'xxxxxxx',
  postponedDeadline: 'xxxxxxx',
  responseDate: 'xxxxxxx',
  account: 'xxxxxxx',

  // Служебный статус для работы фильтров
  status,
}))

const tabs = [
  'Все',
  'В работе',
  'Просроченные',
  'Выполненные',
] as const

type Tab = (typeof tabs)[number]

function AppealsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Все')
  const [search, setSearch] = useState('')

  const query = search.trim().toLowerCase()

  // Поиск и фильтрация
  const filteredAppeals = appeals.filter((appeal) => {
    let matchesTab = false

    if (activeTab === 'Все') {
      matchesTab = true
    } else if (activeTab === 'В работе') {
      matchesTab =
        appeal.status === 'В работе' ||
        appeal.status === 'Назначено'
    } else if (activeTab === 'Просроченные') {
      matchesTab = appeal.status === 'Просрочено'
    } else {
      matchesTab = appeal.status === 'Выполнено'
    }

    const matchesSearch = Object.values(appeal).some(
      (value) => value.toLowerCase().includes(query)
    )

    return matchesTab && matchesSearch
  })

  return (
    <div className="min-w-0 text-white">

      {/* Заголовок и кнопка */}
      <div className="flex flex-wrap items-center justify-between gap-[20px]">

        <div>
          <h1 className="text-[36px] font-bold leading-[44px]">
            Обращения
          </h1>

          <p className="mt-[5px] text-[20px] font-semibold text-[#dcebff]">
            Просмотр и управление обращениями
          </p>
        </div>

        <Link
          to="/templates"
          className="inline-flex h-[48px] items-center justify-center rounded-[6px] bg-[#06a4dd] px-[26px] text-[16px] font-semibold text-white transition-colors hover:bg-[#078fbe]"
        >
          Добавить обращение
        </Link>

      </div>

      {/* Вкладки фильтрации */}
      <div className="mt-[24px] flex overflow-x-auto border-b border-[#284966]">

        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            aria-pressed={activeTab === tab}
            className={`h-[40px] shrink-0 border-b-[2px] px-[22px] text-[18px] transition-colors ${
              activeTab === tab
                ? 'rounded-t-[6px] border-[#258bff] bg-[#1b3c5d] text-white'
                : 'border-transparent text-[#dcebff] hover:bg-[#173859]'
            }`}
          >
            {tab}
          </button>
        ))}

      </div>

      {/* Поиск обращений */}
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
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск по обращениям, заявителям, адресам..."
          aria-label="Поиск обращений"
          className="h-[38px] w-full rounded-[6px] border border-[#284966] bg-[#173859] pl-[40px] pr-[12px] text-[12px] text-white outline-none placeholder:text-[#8da8c4] focus:border-[#258bff]"
        />

      </div>

      {/* Таблица обращений */}
      <AppealsTable appeals={filteredAppeals} />

    </div>
  )
}

export default AppealsPage
