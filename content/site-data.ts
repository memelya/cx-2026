export const site = {
  name: 'CX 2026',
  eyebrow: 'Banking CX Intelligence Platform',
  description:
    'Платформа для банков, которая связывает клиентские сигналы, операционные SLA, цифровые воронки и финансовый эффект в единую картину клиентского опыта.',
  note:
    'Synthetic banking demo: сценарии, метрики и кейсы ниже являются демонстрационными placeholders без персональных данных.'
};

export const metrics = [
  { label: 'NPS affluent', value: '+14 п.п.', detail: 'динамика по премиальному сегменту' },
  { label: 'FCR contact center', value: '78%', detail: 'решение с первого обращения' },
  { label: 'Complaint SLA', value: '91%', detail: 'обращения закрыты в норматив' },
  { label: 'Mobile drop-off', value: '-23%', detail: 'провалы в цифровой заявке' }
];

export const features = [
  'Executive CX Risk Radar для розничного блока, digital banking и контакт-центра',
  'Сквозная карта пути клиента: заявка, KYC, выдача, обслуживание, удержание',
  'Причины жалоб и эскалаций по продуктам, каналам, регионам и сегментам',
  'Связь NPS, CSI, CSAT, CES с оттоком, LTV, cross-sell и операционными SLA',
  'Контроль FCR, AHT, transfer rate, повторных обращений и качества закрытия кейсов',
  'Executive views без раскрытия ПДн: агрегации, роли доступа, audit-ready логика'
];

export const dashboards = [
  {
    title: 'Digital Banking Health',
    text: 'Мобильный и интернет-банк: login issues, падения воронок, ошибки платежей, скорость решения обращений.'
  },
  {
    title: 'Complaints & Escalations',
    text: 'Жалобы, претензии, повторные обращения, регуляторные риски и SLA по критичным темам.'
  },
  {
    title: 'Branch & RM Experience',
    text: 'Отделения и персональные менеджеры: очередь, консультации, продажи, качество follow-up.'
  }
];

export const journeys = [
  {
    name: 'Открытие карты / счёта',
    pain: 'KYC, ожидание решения, первая авторизация в приложении',
    signals: ['conversion', 'CES', 'time-to-card', 'first login success']
  },
  {
    name: 'Кредитная заявка',
    pain: 'Провалы между анкетой, скорингом, документами и выдачей',
    signals: ['drop-off', 'approval time', 'complaint reason', 'call-back SLA']
  },
  {
    name: 'Обращение в поддержку',
    pain: 'Повторы, переводы между линиями, невнятное закрытие кейса',
    signals: ['FCR', 'AHT', 'repeat contact', 'CSAT after case']
  },
  {
    name: 'Премиальное обслуживание',
    pain: 'Качество RM, скорость ответа, персонализация, сохранение доверия',
    signals: ['NPS affluent', 'response SLA', 'portfolio churn risk', 'next best action']
  }
];

export const dataSources = [
  'CRM и клиентский профиль',
  'DWH / Data Lake / CDP',
  'Контакт-центр и speech/text analytics',
  'Мобильный банк и интернет-банк',
  'Система жалоб и претензий',
  'Survey-платформы: NPS, CSI, CSAT, CES',
  'Операционные SLA и тикетинг',
  'Транзакционные события и продуктовые воронки'
];

export const governance = [
  'Role-based access для CX, риска, операций, digital и топ-менеджмента',
  'Executive dashboards без ПДн и с агрегированными срезами',
  'Audit trail для источников, расчётов и изменений метрик',
  'Private cloud / on-prem ready архитектура для банковского контура'
];

export const cases = [
  {
    company: 'Розничный банк · digital onboarding',
    result: '-18% drop-off',
    context: 'Нашли точки потери клиентов между KYC, скорингом и первым входом в мобильный банк.'
  },
  {
    company: 'Контакт-центр · претензии',
    result: '+12 п.п. FCR',
    context: 'Связали темы жалоб, переводы между линиями и повторные обращения с качеством закрытия кейсов.'
  },
  {
    company: 'Премиальный сегмент · удержание',
    result: '-9% churn risk',
    context: 'Собрали ранние сигналы недовольства по RM, инвестиционным продуктам и скорости реакции.'
  }
];

export const faq = [
  {
    q: 'Можно ли подключить банковские источники без раскрытия ПДн?',
    a: 'Да. Для executive view достаточно агрегированных витрин, обезличенных идентификаторов и ролевого доступа к детализации.'
  },
  {
    q: 'Это замена BI или CRM?',
    a: 'Нет. CX 2026 дополняет BI и CRM: делает слой клиентского опыта, где операционные события связываются с эмоциями, жалобами и бизнес-эффектом.'
  },
  {
    q: 'С чего начать пилот в банке?',
    a: 'Лучший старт — один journey: кредитная заявка, мобильный банк или контакт-центр. За 4–6 недель можно собрать витрину, метрики и executive dashboard.'
  }
];
