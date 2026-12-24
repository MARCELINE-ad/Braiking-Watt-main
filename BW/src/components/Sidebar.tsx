
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo.png'
import powerLines from '../assets/power-lines.png'

// Подключаем иконки меню
import homeIcon from '../assets/icons/home.svg'
import incidentsIcon from '../assets/icons/incidents.svg'
import mapIcon from '../assets/icons/map.svg'
import activitiesIcon from '../assets/icons/activities.svg'
import usersIcon from '../assets/icons/users.svg'
import templatesIcon from '../assets/icons/templates.svg'
import settingsIcon from '../assets/icons/settings.svg'

// Массив пунктов меню
const menuItems = [
  { title: 'Главная', path: '/', icon: homeIcon },
  { title: 'Обращения', path: '/incidents', icon: incidentsIcon },
  { title: 'Карта обращений', path: '/map', icon: mapIcon },
  { title: 'Мероприятия', path: '/activities', icon: activitiesIcon },
  { title: 'Пользователи', path: '/users', icon: usersIcon },
  { title: 'Адресная программа', path: '/address-program', icon: activitiesIcon },
  { title: 'Заполнение шаблонов', path: '/templates', icon: templatesIcon },
  { title: 'Настройки', path: '/settings', icon: settingsIcon },
]

function Sidebar() {
  return (
    <aside className="relative w-[300px] min-h-screen shrink-0 overflow-hidden bg-[#091522] text-white">

      {/* Логотип и название */}
      <div className="flex h-[94px] items-center gap-[6px] border-b border-white/10 px-[24px]">

        <img
          src={logo}
          alt="Логотип Breaking Watt"
          className="h-[60px] w-[60px] shrink-0 object-contain"
        />

        <div className="flex flex-col font-bold text-white">
          <span className="text-[28px] leading-[34px]">
            Breaking
          </span>

          <span className="text-[22px] leading-[26px]">
            Watt
          </span>
        </div>

      </div>

      {/* Навигация */}
      <nav className="flex flex-col mt-[10px]">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `relative flex h-[44px] items-center gap-[7px] px-[6px] text-[16px] font-medium transition-colors ${
                isActive
                  ? 'bg-[#173859] text-white before:absolute before:left-0 before:top-0 before:h-full before:w-[3px] before:bg-[#1e78f0]'
                  : 'text-white hover:bg-white/10'
              }`
            }
          >

            {/* Иконка пункта */}
            <img
              src={item.icon}
              alt=""
              className="h-[24px] w-[24px] shrink-0"
            />

            {/* Название пункта */}
            <span>{item.title}</span>

          </NavLink>
        ))}

      </nav>

      {/* Декоративное изображение из Figma */}
      <div className="absolute bottom-0 left-0 h-[458px] w-full overflow-hidden">
        <img
          src={powerLines}
          alt="Надежная энергия для людей"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Версия приложения */}
      <p className="absolute bottom-[11px] left-[15px] text-[10px] text-[#6e8baa]">
        Версия 1.0.0
      </p>

    </aside>
  )
}

export default Sidebar
