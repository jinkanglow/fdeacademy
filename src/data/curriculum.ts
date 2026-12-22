export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const sections = [
  { id: 'introduction', en: 'Introduction to FDE', zh: '认识前线部署工程师' },
  { id: 'workflow', en: 'How FDE Works', zh: 'FDE 如何开展工作' },
  { id: 'business', en: 'Business Understanding', zh: '业务理解' },
  { id: 'data-systems', en: 'Data & Systems', zh: '数据与系统' },
  { id: 'architecture', en: 'Software Architecture', zh: '软件架构' },
  { id: 'ai-engineering', en: 'AI Engineering', zh: 'AI 工程' },
  { id: 'delivery', en: 'Delivery & Adoption', zh: '交付与采纳' },
  { id: 'fde-thinking', en: 'Thinking Like an FDE', zh: 'FDE 思维方式' },
] as const;

export function localize(locale: Locale, en: string, zh: string) {
  return locale === 'zh' ? zh : en;
}

export function localeHref(locale: Locale, path = '') {
  const normalized = path.replace(/^\/+|\/+$/g, '');
  return normalized ? `/${locale}/${normalized}` : `/${locale}`;
}
