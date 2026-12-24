
import { useState } from 'react'

type WorkProgram =
  | 'technological_connection'
  | 'replacement_522_fz'
  | 'repair_program'

type ConsumerType = 'individual' | 'legal_entity'

type DocumentSaveType =
  | 'technical_conditions'
  | 'installation_report'
  | 'both'

type DeviceRecordFormData = {
  workProgram: WorkProgram | null

  // Объект
  resVisibilityArea: string
  transformerPointNumber: string
  line04kv: string
  manualObjectEntry: boolean
  substationName: string
  line610kv: string

  // Прибор
  meterType: string
  meterSerialNumber: string
  ipAddress: string
  gatewayDetails: string
  connectThroughGateway: boolean
  currentTransformersAbsent: boolean
  currentTransformerRatio: string

  // Потребитель
  consumerType: ConsumerType
  consumerName: string
  personalAccountNumber: string
  consumerAddress: string
  addressHint: string

  // Даты
  meterManufactureDate: string
  installationDate: string
}

type DeviceSaveRequest = {
  documentType: DocumentSaveType
  deviceRecord: DeviceRecordFormData
}

// НАЧАЛЬНЫЕ ЗНАЧЕНИЯ ФОРМЫ


const initialFormData: DeviceRecordFormData = {
  workProgram: null,

  resVisibilityArea: '',
  transformerPointNumber: '',
  line04kv: '',
  manualObjectEntry: false,
  substationName: '',
  line610kv: '',

  meterType: '',
  meterSerialNumber: '',
  ipAddress: '',
  gatewayDetails: '',
  connectThroughGateway: true,
  currentTransformersAbsent: false,
  currentTransformerRatio: '1',

  consumerType: 'legal_entity',
  consumerName: '',
  personalAccountNumber: '',
  consumerAddress: '',
  addressHint: '',

  meterManufactureDate: '',
  installationDate: '',
}

const visibilityAreas = [
  'Область 1',
  'Область 2',
  'Область 3',
  'Область 4',
]

const meterTypes = [
  'Тип ПУ 1',
  'Тип ПУ 2',
  'Тип ПУ 3',
]

const workPrograms: {
  id: WorkProgram
  label: string
}[] = [
  {
    id: 'technological_connection',
    label: 'Технологическое присоединение',
  },
  {
    id: 'replacement_522_fz',
    label: 'Замена по 522-ФЗ',
  },
  {
    id: 'repair_program',
    label: 'Замена по ремонтной программе',
  },
]

const documentSaveLabels: Record<DocumentSaveType, string> = {
  technical_conditions: 'Сохранить ТУ',
  installation_report: 'Сохранить монтажную',
  both: 'Сохранить оба',
}

// ОБЩИЕ СТИЛИ

const sectionClassName =
  'relative rounded-[8px] border border-[#1c466b] bg-[#0e2944] py-[14px] pl-[56px] pr-[16px]'

const inputClassName =
  'h-[34px] w-full min-w-0 rounded-[5px] border border-[#1e4162] bg-[#193a5b] px-[12px] text-[12px] text-white outline-none placeholder:text-[#7895b3] focus:border-[#3a9eff]'

const labelClassName =
  'mb-[5px] block text-[11px] font-semibold text-[#e8f2ff]'

// ОСНОВНАЯ СТРАНИЦА

function TemplatesPage() {
  const [formData, setFormData] =
    useState<DeviceRecordFormData>(initialFormData)

  const [statusMessage, setStatusMessage] = useState('')

  // Изменение любого поля формы
  function updateFormField<
    K extends keyof DeviceRecordFormData
  >(
    fieldName: K,
    fieldValue: DeviceRecordFormData[K]
  ) {
    setFormData((currentData) => ({
      ...currentData,
      [fieldName]: fieldValue,
    }))
  }

  function scrollToSection(sectionId: string) {
    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
  }

  function handleClearForm() {
    setFormData({ ...initialFormData })
    setStatusMessage('')
  }

  function handleSaveDocument(
    documentType: DocumentSaveType
  ) {
    const saveRequest: DeviceSaveRequest = {
      documentType,
      deviceRecord: { ...formData },
    }

    setStatusMessage(
      `Действие «${documentSaveLabels[saveRequest.documentType]}» выбрано. Генерация пока не подключена.`
    )
  }

  return (
    <div className="min-w-0 text-white">

      {/* Заголовок страницы */}
      <h1 className="mb-[24px] text-[20px] font-bold">
        Создание записи прибора учета
      </h1>

      <div className="flex items-stretch gap-[24px]">

        {/* ЛЕВАЯ НАВИГАЦИЯ ПО ЧЕТЫРЕМ ШАГАМ */}

        <aside className="hidden w-[118px] shrink-0 self-stretch lg:block">

          <div className="sticky top-[20px]">

            {[
              {
                number: '01',
                label: 'Объект',
                sectionId: 'device-object',
              },
              {
                number: '02',
                label: 'Прибор',
                sectionId: 'device-meter',
              },
              {
                number: '03',
                label: 'Потребитель',
                sectionId: 'device-consumer',
              },
              {
                number: '04',
                label: 'Дата',
                sectionId: 'device-dates',
              },
            ].map((step, index, steps) => (
              <div
                key={step.number}
                className="relative flex min-h-[45px] items-start gap-[14px]"
              >

                {/* Соединительная линия */}
                {index < steps.length - 1 && (
                  <div className="absolute left-[17px] top-[34px] h-[17px] w-px bg-[#c2d5e8]" />
                )}

                <button
                  type="button"
                  onClick={() =>
                    scrollToSection(step.sectionId)
                  }
                  className="flex h-[35px] w-[35px] shrink-0 items-center justify-center rounded-full border border-[#d6e6f5] bg-[#112c48] text-[10px] text-white hover:border-[#3a9eff]"
                >
                  {step.number}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    scrollToSection(step.sectionId)
                  }
                  className="mt-[10px] text-left text-[11px] font-semibold text-[#e8f2ff] hover:text-[#54aaff]"
                >
                  {step.label}
                </button>

              </div>
            ))}

          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-[8px]">

          {/* 01. ОБЪЕКТ                              */}

          <section
            id="device-object"
            className={sectionClassName}
          >

            <span className="absolute left-[10px] top-[10px] text-[32px] font-bold leading-none text-[#3799ff]">
              01
            </span>

            <h2 className="text-[18px] font-bold">
              Объект
            </h2>

            <p className="mt-[2px] text-[11px] text-[#7795b3]">
              Выберите программу и РЭС, затем введите номер
              ТП. ПС и ВЛ будут найдены автоматически.
            </p>

            {/* Выбор программы и области видимости */}
            <div className="mt-[13px] grid grid-cols-1 gap-[14px] xl:grid-cols-2">

              <div>
                <span className={labelClassName}>
                  Программа работ
                </span>

                <div className="flex flex-wrap gap-[5px]">

                  {workPrograms.map((program) => (
                    <button
                      key={program.id}
                      type="button"
                      onClick={() =>
                        updateFormField(
                          'workProgram',
                          program.id
                        )
                      }
                      aria-pressed={
                        formData.workProgram === program.id
                      }
                      className={`rounded-[5px] border px-[8px] py-[7px] text-[10px] font-semibold transition-colors ${
                        formData.workProgram === program.id
                          ? 'border-[#3799ff] bg-[#2689e8] text-white'
                          : 'border-[#365879] bg-[#183853] text-[#dcebff] hover:bg-[#245075]'
                      }`}
                    >
                      {program.label}
                    </button>
                  ))}

                </div>
              </div>

              <div>
                <label
                  htmlFor="res-visibility-area"
                  className={labelClassName}
                >
                  Область видимости РЭС
                </label>

                <select
                  id="res-visibility-area"
                  value={formData.resVisibilityArea}
                  onChange={(event) =>
                    updateFormField(
                      'resVisibilityArea',
                      event.target.value
                    )
                  }
                  className={inputClassName}
                >
                  <option value="">
                    Выберите область видимости
                  </option>

                  {visibilityAreas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>

                <p className="mt-[4px] text-[10px] text-[#88a2bf]">
                  Всего 4 области видимости
                </p>
              </div>

            </div>

            {/* Номер ТП и ВЛ 0,4 кВ */}
            <div className="mt-[12px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="transformer-point-number"
                  className={labelClassName}
                >
                  Номер ТП
                </label>

                <input
                  id="transformer-point-number"
                  type="text"
                  value={formData.transformerPointNumber}
                  onChange={(event) =>
                    updateFormField(
                      'transformerPointNumber',
                      event.target.value
                    )
                  }
                  placeholder="Введите номер ТП"
                  className={inputClassName}
                />
              </div>

              <div>
                <span className={labelClassName}>
                  ВЛ 0,4 кВ
                </span>

                <div className="flex gap-[5px]">

                  <input
                    aria-label="ВЛ 0,4 кВ"
                    type="text"
                    value={formData.line04kv}
                    onChange={(event) =>
                      updateFormField(
                        'line04kv',
                        event.target.value
                      )
                    }
                    placeholder="Введите ВЛ 0,4 кВ"
                    className={inputClassName}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      updateFormField(
                        'manualObjectEntry',
                        !formData.manualObjectEntry
                      )
                    }
                    aria-pressed={
                      formData.manualObjectEntry
                    }
                    className={`h-[34px] shrink-0 rounded-[5px] border px-[14px] text-[11px] ${
                      formData.manualObjectEntry
                        ? 'border-[#3799ff] bg-[#2689e8]'
                        : 'border-[#c4d7e8] bg-[#15324f] hover:bg-[#214968]'
                    }`}
                  >
                    Вручную
                  </button>

                </div>
              </div>

            </div>

            {/* Информация об объекте */}
            <div className="mt-[10px] grid grid-cols-1 gap-[12px] rounded-[6px] border border-[#16466e] bg-[#0b2745] px-[16px] py-[11px] lg:grid-cols-2">

              <div>
                <p className="text-[10px] font-semibold text-white">
                  Объект в базе
                </p>

                <p className="mt-[4px] text-[10px] text-[#8ea9c5]">
                  Поиск будет подключён через API
                </p>

                <p className="mt-[6px] text-[10px]">
                  ПС: {formData.substationName || '—'}
                </p>
              </div>

              <div>
                <p className="mt-[21px] text-[10px]">
                  ВЛ 6–10 кВ: {formData.line610kv || '—'}
                </p>
              </div>

            </div>

            {/* Ручное заполнение данных объекта */}
            {formData.manualObjectEntry && (
              <div className="mt-[12px] grid grid-cols-1 gap-[10px] lg:grid-cols-2">

                <div>
                  <label
                    htmlFor="substation-name"
                    className={labelClassName}
                  >
                    Наименование ПС
                  </label>

                  <input
                    id="substation-name"
                    value={formData.substationName}
                    onChange={(event) =>
                      updateFormField(
                        'substationName',
                        event.target.value
                      )
                    }
                    placeholder="Введите ПС вручную"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="line-610kv"
                    className={labelClassName}
                  >
                    ВЛ 6–10 кВ
                  </label>

                  <input
                    id="line-610kv"
                    value={formData.line610kv}
                    onChange={(event) =>
                      updateFormField(
                        'line610kv',
                        event.target.value
                      )
                    }
                    placeholder="Введите ВЛ вручную"
                    className={inputClassName}
                  />
                </div>

              </div>
            )}

          </section>

          {/* 02. ПРИБОР                              */}

          <section
            id="device-meter"
            className={sectionClassName}
          >

            <span className="absolute left-[10px] top-[10px] text-[32px] font-bold leading-none text-[#3799ff]">
              02
            </span>

            <h2 className="text-[18px] font-bold">
              Прибор
            </h2>

            <p className="mt-[2px] text-[11px] text-[#7795b3]">
              Параметры прибора, сетевое подключение
              и трансформаторы тока
            </p>

            {/* Тип и серийный номер */}
            <div className="mt-[13px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="meter-type"
                  className={labelClassName}
                >
                  Тип ПУ
                </label>

                <select
                  id="meter-type"
                  value={formData.meterType}
                  onChange={(event) =>
                    updateFormField(
                      'meterType',
                      event.target.value
                    )
                  }
                  className={inputClassName}
                >
                  <option value="">
                    Выбор ПУ
                  </option>

                  {meterTypes.map((meterType) => (
                    <option
                      key={meterType}
                      value={meterType}
                    >
                      {meterType}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="meter-serial-number"
                  className={labelClassName}
                >
                  Серийный номер
                </label>

                <input
                  id="meter-serial-number"
                  type="text"
                  value={formData.meterSerialNumber}
                  onChange={(event) =>
                    updateFormField(
                      'meterSerialNumber',
                      event.target.value
                    )
                  }
                  placeholder="Введите заводской номер"
                  className={inputClassName}
                />
              </div>

            </div>

            {/* Сетевое подключение */}
            <div className="mt-[12px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="meter-ip-address"
                  className={labelClassName}
                >
                  IP-адрес
                </label>

                <input
                  id="meter-ip-address"
                  type="text"
                  value={formData.ipAddress}
                  onChange={(event) =>
                    updateFormField(
                      'ipAddress',
                      event.target.value
                    )
                  }
                  placeholder="Например, 192.168.1.50"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="gateway-details"
                  className={labelClassName}
                >
                  Данные шлюза
                </label>

                <input
                  id="gateway-details"
                  type="text"
                  value={formData.gatewayDetails}
                  onChange={(event) =>
                    updateFormField(
                      'gatewayDetails',
                      event.target.value
                    )
                  }
                  placeholder="MAC-адрес / данные шлюза"
                  disabled={!formData.connectThroughGateway}
                  className={`${inputClassName} disabled:cursor-not-allowed disabled:opacity-50`}
                />
              </div>

            </div>

            {/* Переключатели */}
            <div className="mt-[12px] grid grid-cols-1 items-center gap-[10px] lg:grid-cols-2">

              <label className="flex cursor-pointer items-center gap-[10px] text-[12px] font-semibold">

                <input
                  type="checkbox"
                  checked={formData.connectThroughGateway}
                  onChange={(event) =>
                    updateFormField(
                      'connectThroughGateway',
                      event.target.checked
                    )
                  }
                  className="h-[15px] w-[15px] accent-[#0e9acb]"
                />

                Подключение через шлюз
              </label>

              <div className="flex items-center gap-[12px]">

                <label className="flex flex-1 cursor-pointer items-center gap-[10px] text-[12px] font-semibold">

                  <input
                    type="checkbox"
                    checked={formData.currentTransformersAbsent}
                    onChange={(event) =>
                      updateFormField(
                        'currentTransformersAbsent',
                        event.target.checked
                      )
                    }
                    className="h-[15px] w-[15px] accent-[#0e9acb]"
                  />

                  Трансформаторы тока отсутствуют
                </label>

                <input
                  type="text"
                  aria-label="Коэффициент трансформации тока"
                  value={formData.currentTransformerRatio}
                  onChange={(event) =>
                    updateFormField(
                      'currentTransformerRatio',
                      event.target.value
                    )
                  }
                  disabled={formData.currentTransformersAbsent}
                  className={`${inputClassName} max-w-[130px] disabled:opacity-50`}
                />

              </div>

            </div>

            {/* Справочные данные прибора */}
            <div className="mt-[12px] grid grid-cols-1 gap-[12px] rounded-[6px] border border-[#16466e] bg-[#0b2745] px-[16px] py-[11px] lg:grid-cols-2">

              <div>
                <p className="text-[10px] font-semibold">
                  Справочная информация по прибору
                </p>

                <p className="mt-[5px] text-[10px]">
                  Технический пароль устройства: —
                </p>
              </div>

              <div className="flex items-end">
                <p className="text-[10px]">
                  Связной номер: —
                </p>
              </div>

            </div>

          </section>

          {/* 03. ПОТРЕБИТЕЛЬ                         */}

          <section
            id="device-consumer"
            className={sectionClassName}
          >

            <span className="absolute left-[10px] top-[10px] text-[32px] font-bold leading-none text-[#3799ff]">
              03
            </span>

            <div className="flex flex-wrap items-center gap-[16px]">

              <div>
                <h2 className="text-[18px] font-bold">
                  Потребитель
                </h2>

                <p className="mt-[2px] text-[11px] text-[#7795b3]">
                  Адрес и данные лицевого счета
                </p>
              </div>

              {/* Тип потребителя */}
              <div className="flex overflow-hidden rounded-[5px] bg-[#0b2037]">

                <button
                  type="button"
                  onClick={() =>
                    updateFormField(
                      'consumerType',
                      'individual'
                    )
                  }
                  aria-pressed={
                    formData.consumerType === 'individual'
                  }
                  className={`px-[12px] py-[6px] text-[11px] font-semibold ${
                    formData.consumerType === 'individual'
                      ? 'bg-[#2689e8] text-white'
                      : 'text-white hover:bg-[#183853]'
                  }`}
                >
                  Физическое лицо
                </button>

                <button
                  type="button"
                  onClick={() =>
                    updateFormField(
                      'consumerType',
                      'legal_entity'
                    )
                  }
                  aria-pressed={
                    formData.consumerType === 'legal_entity'
                  }
                  className={`px-[12px] py-[6px] text-[11px] font-semibold ${
                    formData.consumerType === 'legal_entity'
                      ? 'bg-[#2689e8] text-white'
                      : 'text-white hover:bg-[#183853]'
                  }`}
                >
                  Юридическое лицо
                </button>

              </div>

            </div>

            {/* Имя и лицевой счет */}
            <div className="mt-[12px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="consumer-name"
                  className={labelClassName}
                >
                  {formData.consumerType === 'legal_entity'
                    ? 'Наименование ЮЛ'
                    : 'ФИО потребителя'}
                </label>

                <input
                  id="consumer-name"
                  type="text"
                  value={formData.consumerName}
                  onChange={(event) =>
                    updateFormField(
                      'consumerName',
                      event.target.value
                    )
                  }
                  placeholder={
                    formData.consumerType === 'legal_entity'
                      ? 'Например, ООО Энерго'
                      : 'Введите ФИО'
                  }
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="personal-account-number"
                  className={labelClassName}
                >
                  Номер лицевого счета
                </label>

                <input
                  id="personal-account-number"
                  type="text"
                  value={formData.personalAccountNumber}
                  onChange={(event) =>
                    updateFormField(
                      'personalAccountNumber',
                      event.target.value
                    )
                  }
                  placeholder="Введите номер"
                  className={inputClassName}
                />
              </div>

            </div>

            {/* Адрес */}
            <div className="mt-[12px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="consumer-address"
                  className={labelClassName}
                >
                  Адрес объекта
                </label>

                <input
                  id="consumer-address"
                  type="text"
                  value={formData.consumerAddress}
                  onChange={(event) =>
                    updateFormField(
                      'consumerAddress',
                      event.target.value
                    )
                  }
                  placeholder="Улица, дом, квартира"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="address-hint"
                  className={labelClassName}
                >
                  Подсказка
                </label>

                <input
                  id="address-hint"
                  type="text"
                  value={formData.addressHint}
                  onChange={(event) =>
                    updateFormField(
                      'addressHint',
                      event.target.value
                    )
                  }
                  placeholder="Квартира определится автоматически"
                  className={inputClassName}
                />
              </div>

            </div>

          </section>

          {/* 04. ДАТА                                */}

          <section
            id="device-dates"
            className={sectionClassName}
          >

            <span className="absolute left-[10px] top-[10px] text-[32px] font-bold leading-none text-[#3799ff]">
              04
            </span>

            <h2 className="text-[18px] font-bold">
              Дата
            </h2>

            <p className="mt-[2px] text-[11px] text-[#7795b3]">
              Даты выпуска и установки прибора учета
            </p>

            <div className="mt-[13px] grid grid-cols-1 gap-[8px] lg:grid-cols-2">

              <div>
                <label
                  htmlFor="meter-manufacture-date"
                  className={labelClassName}
                >
                  Дата выпуска ПУ
                </label>

                <input
                  id="meter-manufacture-date"
                  type="text"
                  inputMode="numeric"
                  value={formData.meterManufactureDate}
                  onChange={(event) =>
                    updateFormField(
                      'meterManufactureDate',
                      event.target.value
                    )
                  }
                  placeholder="ДД.ММ.ГГГГ"
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="meter-installation-date"
                  className={labelClassName}
                >
                  Дата установки
                </label>

                <input
                  id="meter-installation-date"
                  type="text"
                  inputMode="numeric"
                  value={formData.installationDate}
                  onChange={(event) =>
                    updateFormField(
                      'installationDate',
                      event.target.value
                    )
                  }
                  placeholder="ДД.ММ.ГГГГ"
                  className={inputClassName}
                />
              </div>

            </div>

          </section>

        </div>
      </div>

      {/* ========================================= */}
      {/* 9. НИЖНИЕ КНОПКИ                          */}
      {/* Фон и закрепление панели убраны.           */}
      {/* ========================================= */}

      <div className="mt-[28px] px-[20px] py-[12px]">

        {/* Сообщение при попытке сохранения */}
        {statusMessage && (
          <p
            role="status"
            className="mb-[10px] rounded-[5px] border border-[#2c5577] bg-[#173859] px-[12px] py-[8px] text-[11px] text-[#dcebff]"
          >
            {statusMessage}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-[12px]">

          {/* Статус интерфейса */}
          <div className="flex items-center gap-[7px]">

            <span className="h-[9px] w-[9px] rounded-full bg-[#18a873]" />

            <span className="text-[11px] text-[#e8f2ff]">
              Готово к заполнению
            </span>

          </div>

          {/* Кнопки сохранения */}
          <div className="flex flex-wrap gap-[10px]">

            <button
              type="button"
              onClick={handleClearForm}
              className="h-[34px] rounded-[5px] bg-white px-[18px] text-[12px] font-semibold text-[#152536] hover:bg-[#e2eef8]"
            >
              Очистить
            </button>

            <button
              type="button"
              onClick={() =>
                handleSaveDocument('technical_conditions')
              }
              className="h-[34px] rounded-[5px] bg-white px-[20px] text-[12px] font-semibold text-[#152536] hover:bg-[#e2eef8]"
            >
              Сохранить ТУ
            </button>

            <button
              type="button"
              onClick={() =>
                handleSaveDocument('installation_report')
              }
              className="h-[34px] rounded-[5px] bg-white px-[20px] text-[12px] font-semibold text-[#152536] hover:bg-[#e2eef8]"
            >
              Сохранить монтажную
            </button>

            <button
              type="button"
              onClick={() =>
                handleSaveDocument('both')
              }
              className="h-[34px] rounded-[5px] bg-white px-[20px] text-[12px] font-semibold text-[#152536] hover:bg-[#e2eef8]"
            >
              Сохранить оба
            </button>

          </div>

        </div>
      </div>

    </div>
  )
}

export default TemplatesPage
