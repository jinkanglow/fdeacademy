export const locales = ['en', 'zh'] as const;
export type Locale = (typeof locales)[number];

export const sections = [
  { id: 'introduction', en: 'Introduction to FDE', zh: '认识前线部署工程师' },
  { id: 'workflow', en: 'FDE Workflow', zh: 'FDE 工作流程' },
  { id: 'business', en: 'Business Insight', zh: '业务洞察力' },
  { id: 'data-systems', en: 'Technical Engineering: Data & Systems', zh: '技术工程力：数据与系统' },
  { id: 'architecture', en: 'Solution Architecture', zh: '解决方案力：软件架构' },
  { id: 'ai-engineering', en: 'AI Augmentation', zh: 'AI 增强力：AI 工程' },
  { id: 'ai-roadmap', en: 'AI Engineering Roadmap', zh: 'AI 工程知识点精读' },
  { id: 'delivery', en: 'Delivery & Change', zh: '交付与变革力' },
  { id: 'fde-thinking', en: 'Communication & Leadership', zh: '沟通与领导力' },
] as const;

export function localize(locale: Locale, en: string, zh: string) {
  return locale === 'zh' ? zh : en;
}

export function localeHref(locale: Locale, path = '') {
  const normalized = path.replace(/^\/+|\/+$/g, '');
  return normalized ? `/${locale}/${normalized}` : `/${locale}`;
}
