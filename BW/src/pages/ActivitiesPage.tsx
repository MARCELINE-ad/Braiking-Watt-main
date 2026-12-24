
import { useState, type FormEvent } from 'react'

import ActivitiesTable, {
  type Activity,
  type ActivityStatus,
} from '../components/ActivitiesTable'

// =====================================================
// ВРЕМЕННЫЕ ТЕСТОВЫЕ ДАННЫЕ
// Вместо реальных данных отображается xxxxx.
// =====================================================

// Служебные статусы позволяют проверять вкладки.
// В таблице у временных строк отображается xxxxx.
const mockStatuses: ActivityStatus[] = [
  'В работе',
  'Просрочено',
  'Выполнено',
  'Назначено',
  'В работе',
]

// Создание временной строки
function createPlaceholderActivity(
  index: number,
  status: ActivityStatus
): Activity {
  return {
    id: `placeholder-${index + 1}`,
    resNumber: 'xxxxx',
    receivedAt: 'xxxxx',
    channel: 'xxxxx',
    intakeLevel: 'xxxxx',
    client: 'xxxxx',
    contactPhone: 'xxxxx',
    category: 'xxxxx',
    objectAddress: 'xxxxx',
    topic: 'xxxxx',
    detailedTopic: 'xxxxx',
    question: 'xxxxx',
    frequency: 'xxxxx',
    plannedActivity: 'xxxxx',
    deadline: 'xxxxx',
    extendedDeadline: 'xxxxx',
    completedAt: 'xxxxx',
    status,
    personalAccount: 'xxxxx',
    isPlaceholder: true,
  }
}

// Временные строки
const initialActivities: Activity[] = mockStatuses.map(
  (status, index) =>
    createPlaceholderActivity(index, status)
)

// =====================================================
// ВКЛАДКИ
// =====================================================

const tabs = [
  'Все',
  'В работе',
  'Просроченные',
  'Выполненные',
] as const

type Tab = (typeof tabs)[number]

// =====================================================
// ФОРМА ДОБАВЛЕНИЯ МЕРОПРИЯТИЯ
// =====================================================

type ActivityDraft = {
  resNumber: string
  objectAddress: string
  plannedActivity: string
  deadline: string
}

const emptyDraft: ActivityDraft = {
  resNumber: '',
  objectAddress: '',
  plannedActivity: '',
  deadline: '',
}

// =====================================================
// ОСНОВНАЯ СТРАНИЦА
// =====================================================

function ActivitiesPage() {
  const [activities, setActivities] =
    useState<Activity[]>(initialActivities)

  const [activeTab, setActiveTab] =
    useState<Tab>('Все')

  const [search, setSearch] = useState('')

  const [showAddForm, setShowAddForm] =
    useState(false)

  const [draft, setDraft] =
    useState<ActivityDraft>(emptyDraft)

  // ===================================================
  // ПОИСК И ФИЛЬТРАЦИЯ
  // ===================================================

  const query = search.trim().toLowerCase()

  const filteredActivities = activities.filter(
    (activity) => {
      let matchesTab = false

      if (activeTab === 'Все') {
        matchesTab = true
      } else if (activeTab === 'В работе') {
        matchesTab =
          activity.status === 'В работе' ||
          activity.status === 'Назначено'
      } else if (activeTab === 'Просроченные') {
        matchesTab =
          activity.status === 'Просрочено'
      } else {
        matchesTab =
          activity.status === 'Выполнено'
      }

      // Для тестовых строк поиск идёт по xxxxx.
      // Для обычных — по значениям всех полей.
      const searchableValues = activity.isPlaceholder
        ? ['xxxxx']
        : Object.values(activity).filter(
            (value): value is string =>
              typeof value === 'string'
          )

      const matchesSearch = searchableValues.some(
        (value) =>
          value.toLowerCase().includes(query)
      )

      return matchesTab && matchesSearch
    }
  )

  // ===================================================
  // ДОБАВЛЕНИЕ МЕРОПРИЯТИЯ
  //
  // Сейчас строка добавляется только в React.
  // TODO: подключить создание через FastAPI.
  // ===================================================

  function handleAddActivity(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (
      !draft.resNumber.trim() ||
      !draft.objectAddress.trim() ||
      !draft.plannedActivity.trim() ||
      !draft.deadline
    ) {
      return
    }

    const newActivity: Activity = {
      id: `activity-${Date.now()}`,
      resNumber: draft.resNumber.trim(),
      receivedAt: new Date().toLocaleDateString('ru-RU'),
      channel: 'xxxxx',
      intakeLevel: 'xxxxx',
      client: 'xxxxx',
      contactPhone: 'xxxxx',
      category: 'xxxxx',
      objectAddress: draft.objectAddress.trim(),
      topic: 'xxxxx',
      detailedTopic: 'xxxxx',
      question: 'xxxxx',
      frequency: 'xxxxx',
      plannedActivity: draft.plannedActivity.trim(),
      deadline: draft.deadline
        .split('-')
        .reverse()
        .join('.'),
      extendedDeadline: 'xxxxx',
      completedAt: 'xxxxx',
      status: 'Назначено',
      personalAccount: 'xxxxx',
      isPlaceholder: false,
    }

    setActivities((currentActivities) => [
      newActivity,
      ...currentActivities,
    ])

    setActiveTab('Все')
    setSearch('')
    setDraft({ ...emptyDraft })
    setShowAddForm(false)
  }

  // ===================================================
  // ЗАКРЫТИЕ ФОРМЫ
  // ===================================================

  function handleCloseAddForm() {
    setShowAddForm(false)
    setDraft({ ...emptyDraft })
  }

  // ===================================================
  // ИНТЕРФЕЙС СТРАНИЦЫ
  // ===================================================

  return (
    <div className="min-w-0 text-white">

      {/* Заголовок и кнопка */}
      <div className="flex flex-wrap items-center justify-between gap-[20px]">

        <div>
          <h1 className="text-[36px] font-bold leading-[44px]">
            Мероприятия
          </h1>

          <p className="mt-[5px] text-[20px] font-semibold text-[#dcebff]">
            Просмотр и управление мероприятиями
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddForm(true)}
          className="inline-flex h-[48px] items-center justify-center rounded-[6px] bg-[#06a4dd] px-[26px] text-[16px] font-semibold text-white transition-colors hover:bg-[#078fbe]"
        >
          Добавить мероприятие
        </button>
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

      {/* Поиск */}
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
          placeholder="Поиск по мероприятиям, объектам, адресам..."
          aria-label="Поиск мероприятий"
          className="h-[38px] w-full rounded-[6px] border border-[#284966] bg-[#173859] pl-[40px] pr-[12px] text-[12px] text-white outline-none placeholder:text-[#8da8c4] focus:border-[#258bff]"
        />

      </div>

      {/* Отдельный компонент таблицы */}
      <ActivitiesTable activities={filteredActivities} />

      {/* ======================================= */}
      {/* ФОРМА ДОБАВЛЕНИЯ МЕРОПРИЯТИЯ             */}
      {/* ======================================= */}

      {showAddForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-[20px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-activity-title"
        >
          <form
            onSubmit={handleAddActivity}
            className="w-full max-w-[520px] rounded-[12px] border border-[#284966] bg-[#112b46] p-[24px] shadow-2xl"
          >

            {/* Заголовок формы */}
            <div className="mb-[24px] flex items-center justify-between">

              <h2
                id="add-activity-title"
                className="text-[22px] font-bold text-white"
              >
                Добавить мероприятие
              </h2>

              <button
                type="button"
                onClick={handleCloseAddForm}
                aria-label="Закрыть форму"
                className="text-[24px] text-[#dcebff] hover:text-white"
              >
                ×
              </button>

            </div>

            {/* Поля формы */}
            <div className="flex flex-col gap-[16px]">

              <label className="flex flex-col gap-[7px] text-[13px]">
                Номер РЭС

                <input
                  required
                  value={draft.resNumber}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      resNumber: event.target.value,
                    })
                  }
                  placeholder="Введите номер РЭС"
                  className="h-[40px] rounded-[6px] border border-[#284966] bg-[#173859] px-[12px] text-white outline-none focus:border-[#258bff]"
                />
              </label>

              <label className="flex flex-col gap-[7px] text-[13px]">
                Адрес объекта

                <input
                  required
                  value={draft.objectAddress}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      objectAddress: event.target.value,
                    })
                  }
                  placeholder="Введите адрес объекта"
                  className="h-[40px] rounded-[6px] border border-[#284966] bg-[#173859] px-[12px] text-white outline-none focus:border-[#258bff]"
                />
              </label>

              <label className="flex flex-col gap-[7px] text-[13px]">
                Запланированное мероприятие

                <input
                  required
                  value={draft.plannedActivity}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      plannedActivity: event.target.value,
                    })
                  }
                  placeholder="Название мероприятия"
                  className="h-[40px] rounded-[6px] border border-[#284966] bg-[#173859] px-[12px] text-white outline-none focus:border-[#258bff]"
                />
              </label>

              <label className="flex flex-col gap-[7px] text-[13px]">
                Срок выполнения мероприятия

                <input
                  required
                  type="date"
                  value={draft.deadline}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      deadline: event.target.value,
                    })
                  }
                  className="h-[40px] rounded-[6px] border border-[#284966] bg-[#173859] px-[12px] text-white outline-none focus:border-[#258bff] [color-scheme:dark]"
                />
              </label>

            </div>

            {/* Кнопки формы */}
            <div className="mt-[24px] flex justify-end gap-[12px]">

              <button
                type="button"
                onClick={handleCloseAddForm}
                className="rounded-[6px] border border-[#46617d] px-[18px] py-[10px] text-[13px] text-white hover:bg-[#173859]"
              >
                Отмена
              </button>

              <button
                type="submit"
                className="rounded-[6px] bg-[#06a4dd] px-[18px] py-[10px] text-[13px] font-semibold text-white hover:bg-[#078fbe]"
              >
                Сохранить
              </button>

            </div>

          </form>
        </div>
      )}

    </div>
  )
}

export default ActivitiesPage
