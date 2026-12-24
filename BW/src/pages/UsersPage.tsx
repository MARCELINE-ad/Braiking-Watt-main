
import { useState } from 'react'
import UsersTable from '../components/UsersTable'

function UsersPage() {
  const [search, setSearch] = useState('')

  return (
    <div className="min-h-full text-white">

      {/* Заголовок страницы и кнопка */}
      <div className="flex flex-wrap items-center justify-between gap-[20px]">

        <div>
          <h1 className="text-[36px] font-bold leading-[44px]">
            Пользователи
          </h1>

          <p className="mt-[5px] text-[20px] font-semibold text-[#dcebff]">
            Управление учетными записями и ролями пользователей
          </p>
        </div>

        {/* Добавление пользователя */}
        <button
          type="button"
          disabled
          title="Добавление пользователя подключим позднее"
          className="rounded-[6px] bg-[#0aa6dc] px-[26px] py-[12px] text-[16px] font-semibold text-white disabled:cursor-not-allowed"
        >
          Добавить пользователя
        </button>

      </div>

      {/* Вкладка пользователей */}
      <div className="mt-[24px] flex items-end border-b border-[#284966]">

        <div className="flex h-[38px] items-center justify-center rounded-t-[6px] border-b-[2px] border-[#2c8cff] bg-[#173859] px-[20px]">

          <span className="text-[18px] text-white">
            Все пользователи
          </span>

        </div>

      </div>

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
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Поиск по логину, роли..."
          aria-label="Поиск пользователей"
          className="h-[38px] w-full rounded-[6px] border border-[#284966] bg-[#173859] pl-[40px] pr-[12px] text-[12px] text-white outline-none placeholder:text-[#8da8c4] focus:border-[#2c8cff]"
        />

      </div>

      {/* Таблица пользователей */}
      <UsersTable search={search} />

    </div>
  )
}

export default UsersPage
