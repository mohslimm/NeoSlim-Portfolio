/**
 * Human-readable labels for the internal project category keys.
 * Shared by the portfolio cards and the full catalogue page.
 */

const CATEGORY_LABELS: Record<string, { fr: string; en: string }> = {
  development: { fr: 'SaaS & IA', en: 'SaaS & AI' },
  productivity: { fr: 'ERP & métier', en: 'ERP & Ops' },
  niches: { fr: 'Verticale', en: 'Vertical' },
};

export function categoryLabel(category: string, language: string): string {
  const entry = CATEGORY_LABELS[category];
  if (entry) return language === 'fr' ? entry.fr : entry.en;
  return category.charAt(0).toUpperCase() + category.slice(1);
}
