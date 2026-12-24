
const user = {
  firstName: 'Иван',
  lastName: 'Иванов',
  role: 'Инженер',
}

// Получаем инициалы: фамилия + имя
function getInitials(firstName: string, lastName: string): string {
  return (
    lastName.charAt(0) + firstName.charAt(0)
  ).toUpperCase()
}

function Header() {
  const initials = getInitials(user.firstName, user.lastName)

  return (
    <header className="flex h-[95px] w-full shrink-0 items-center justify-end bg-gradient-to-r from-[#0b2138] to-[#0a1d32] px-[30px] text-white">

      <div className="flex items-center gap-[13px]">

        {/* Круглый аватар с инициалами */}
        <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#d9e6f2] text-[24px] font-bold text-black">
          {initials}
        </div>

        {/* Фамилия, имя и должность */}
        <div className="flex flex-col">
          <span className="text-[16px] font-bold">
            {user.lastName} {user.firstName}
          </span>

          <span className="text-[13px] font-bold">
            {user.role}
          </span>
        </div>

        {/* Стрелка раскрытия меню */}
        <span className="ml-[10px] text-[18px] text-[#dcebff]">
          ⌄
        </span>

      </div>
    </header>
  )
}

export default Header
