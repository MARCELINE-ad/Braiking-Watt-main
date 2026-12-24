import { Link } from 'react-router-dom'
import AddressProgramTable from '../components/AddressProgramTable'

function AddressProgramPage() {
  return (
    <div className="min-h-full text-white">

      {/* Верхняя часть страницы */}
      <div className="flex flex-wrap items-center justify-between gap-[20px]">

        {/* Заголовок и описание */}
        <div>
          <h1 className="text-[36px] font-bold leading-[44px]">
            Адресная программа
          </h1>

          <p className="mt-[5px] text-[20px] font-semibold text-[#dcebff]">
            Просмотр, фильтрация и управление адресной программой
          </p>
        </div>

        {/* Кнопка добавления */}
        <Link
            to="/templates"
            className="inline-flex items-center justify-center rounded-[6px] bg-[#0aa6dc] px-[26px] py-[12px] text-[16px] font-semibold text-white transition-colors hover:bg-[#0892c2]"
        >
            Добавить инцидент
        </Link>

      </div>

      {/* Полная таблица адресной программы */}
      <AddressProgramTable />

    </div>
  )
}

export default AddressProgramPage
