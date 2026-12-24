
import { useState } from 'react'

type User = {
  id: number
  login: string
  fullName: string
  role: string
  status: string
}

const roles = [
  'Инженер',
  'Администратор',
  'Пользователь',
  'Ограниченный доступ',
]

// Временные тестовые данные
const initialUsers: User[] = [
  {
    id: 1,
    login: 'ivanov',
    fullName: 'Иванов Иван Иванович',
    role: 'Инженер',
    status: 'Свободен',
  },
  {
    id: 2,
    login: 'petrov',
    fullName: 'Петров Пётр Сергеевич',
    role: 'Пользователь',
    status: 'В работе',
  },
  {
    id: 3,
    login: 'sidorov',
    fullName: 'Сидоров Алексей Андреевич',
    role: 'Администратор',
    status: 'Свободен',
  },
  {
    id: 4,
    login: 'smirnova',
    fullName: 'Смирнова Анна Викторовна',
    role: 'Инженер',
    status: 'В работе',
  },
]

type UsersTableProps = {
  search: string
}

function UsersTable({ search }: UsersTableProps) {
  const [users, setUsers] = useState<User[]>(initialUsers)

  const [openRoleMenu, setOpenRoleMenu] =
    useState<number | null>(null)

  // Поиск по пользователям
  const query = search.trim().toLowerCase()

  const filteredUsers = users.filter((user) =>
    user.login.toLowerCase().includes(query) ||
    user.fullName.toLowerCase().includes(query) ||
    user.role.toLowerCase().includes(query)
  )

  // Изменение роли пользователя
  function changeRole(userId: number, newRole: string) {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId
          ? { ...user, role: newRole }
          : user
      )
    )

    setOpenRoleMenu(null)
  }

  return (
    <section className="mt-[28px] min-w-0 rounded-[9px] border border-[#284966] bg-[#0d2741]">

      {/* Заголовок таблицы */}
      <div className="flex h-[48px] items-center px-[15px]">
        <h2 className="text-[16px] font-semibold text-[#f3f7ff]">
          Пользователи
        </h2>
      </div>

      {/* Таблица */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse text-left">

          <thead className="bg-[#173859]">
            <tr className="h-[42px] text-[#dcebff]">

              <th className="w-[15%] px-[14px] text-[11px] font-medium">
                Логин
              </th>

              <th className="w-[27%] px-[14px] text-[11px] font-medium">
                ФИО
              </th>

              <th className="w-[20%] px-[14px] text-[11px] font-medium">
                Роль пользователя
              </th>

              <th className="w-[15%] px-[14px] text-[11px] font-medium">
                Статус
              </th>

              <th className="w-[23%] px-[14px] text-[11px] font-medium">
                Действие
              </th>

            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user, index) => (
              <tr
                key={user.id}
                className={`relative h-[71px] border-b border-[#e0e8f0] ${
                  openRoleMenu === user.id ? 'z-20' : 'z-0'
                } ${
                  index % 2 === 0
                    ? 'bg-white'
                    : 'bg-[#f6f9fd]'
                }`}
              >

                {/* Логин */}
                <td className="px-[14px] text-[11px] text-[#46617d]">
                  {user.login}
                </td>

                {/* ФИО */}
                <td className="px-[14px] text-[11px] font-semibold text-[#132a46]">
                  {user.fullName}
                </td>

                {/* Роль */}
                <td className="px-[14px] text-[11px] font-medium text-[#132a46]">
                  {user.role}
                </td>

                {/* Статус */}
                <td className="px-[14px]">
                  <span
                    className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] text-[11px] font-medium ${
                      user.status === 'Свободен'
                        ? 'bg-[#dcebff] text-[#176bd4]'
                        : 'bg-[#ffe4e7] text-[#d83b48]'
                    }`}
                  >
                    <span>●</span>
                    {user.status}
                  </span>
                </td>

                {/* Изменение роли */}
                <td className="px-[14px]">
                  <div className="relative w-[250px] max-w-full">

                    <button
                      type="button"
                      onClick={() =>
                        setOpenRoleMenu(
                          openRoleMenu === user.id
                            ? null
                            : user.id
                        )
                      }
                      aria-expanded={openRoleMenu === user.id}
                      aria-label={`Поменять роль: ${user.fullName}`}
                      className="flex h-[30px] w-full items-center rounded-[9px] bg-[#173859] px-[12px] text-[12px] font-semibold text-white transition-colors hover:bg-[#284b6f]"
                    >
                      <span className="flex-1 text-center">
                        Поменять роль
                      </span>

                      {/* Стрелка */}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`shrink-0 transition-transform duration-200 ${
                          openRoleMenu === user.id
                            ? 'rotate-180'
                            : ''
                        }`}
                        aria-hidden="true"
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>

                    {/* Меню ролей */}
                    {openRoleMenu === user.id && (
                      <div className="absolute left-0 top-[34px] z-50 w-full rounded-[12px] bg-[#173859] p-[10px] shadow-xl">

                        {roles.map((role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() => changeRole(user.id, role)}
                            aria-pressed={user.role === role}
                            className="flex h-[34px] w-full items-center gap-[12px] rounded-[5px] px-[5px] text-left text-[12px] font-semibold text-white transition-colors hover:bg-[#284b6f]"
                          >
                            {/* Галочка выбранной роли */}
                            <span
                              className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-[4px] ${
                                user.role === role
                                  ? 'bg-[#06a4dd]'
                                  : 'bg-[#f1f1f1]'
                              }`}
                            >
                              {user.role === role && (
                                <span className="text-[12px] font-bold text-white">
                                  ✓
                                </span>
                              )}
                            </span>

                            <span>{role}</span>
                          </button>
                        ))}

                      </div>
                    )}

                  </div>
                </td>

              </tr>
            ))}

            {/* Пользователи не найдены */}
            {filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="h-[80px] bg-white text-center text-[13px] text-[#55708d]"
                >
                  Пользователи не найдены
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </section>
  )
}

export default UsersTable
