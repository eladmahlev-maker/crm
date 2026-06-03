// Converts wireframe wizard data into website builder blocks.
import { getTemplateById } from '@/components/website-builder/block-templates';

const SECTION_TO_TEMPLATE = {
  hero: 'hero_centered',
  about: 'about_simple',
  features: 'features_grid',
  testimonials: 'testimonials_cards',
  stats: 'stats_row',
  pricing: 'pricing_cards',
  faq: 'faq_accordion',
  steps: 'steps_numbered',
  team: 'team_grid',
  gallery: 'gallery_grid',
  cta: 'cta_centered',
  contact: 'contact_with_info',
};

function parseTitleDescLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const [t, d] = line.split('|').map(s => s.trim());
    return { title: t || '', desc: d || '' };
  });
}

function parseStatLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const [v, l] = line.split('|').map(s => s.trim());
    return { value: v || '', label: l || '' };
  });
}

function parseTestimonialLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return { name: parts[0] || '', role: parts[1] || '', content: parts[2] || '', stars: 5 };
  });
}

function parseMemberLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const parts = line.split('|').map(s => s.trim());
    return { name: parts[0] || '', role: parts[1] || '', image: '', bio: '' };
  });
}

function parsePlanLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map((line, idx) => {
    const parts = line.split('|').map(s => s.trim());
    const features = (parts[2] || '').split(',').map(s => s.trim()).filter(Boolean);
    return { name: parts[0] || '', price: parts[1] || '', period: '', features, cta: 'התחל', highlighted: idx === 1 };
  });
}

function parseFaqLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map(line => {
    const [q, a] = line.split('|').map(s => s.trim());
    return { q: q || '', a: a || '' };
  });
}

function parseStepLines(text) {
  if (!text) return [];
  return text.split('\n').map(l => l.trim()).filter(Boolean).map((line, idx) => {
    const [t, d] = line.split('|').map(s => s.trim());
    return { number: String(idx + 1).padStart(2, '0'), title: t || '', desc: d || '' };
  });
}

function buildBlock(section) {
  const templateId = SECTION_TO_TEMPLATE[section.id];
  const tpl = templateId ? getTemplateById(templateId) : null;
  const base = tpl ? { ...tpl.defaultData } : { type: section.id };
  const data = section.data || {};

  if (data.title) base.title = data.title;
  if (data.subtitle) base.subtitle = data.subtitle;

  switch (section.id) {
    case 'hero':
      if (data.cta_primary) base.cta_primary = data.cta_primary;
      if (data.cta_secondary) base.cta_secondary = data.cta_secondary;
      break;
    case 'about':
      if (data.content) base.content = data.content;
      break;
    case 'features': {
      const items = parseTitleDescLines(data.items_text);
      if (items.length) base.items = items.map((it, i) => ({ icon: ['⚡', '🎯', '🔒', '💡', '🚀', '⭐'][i % 6], title: it.title, desc: it.desc }));
      break;
    }
    case 'testimonials': {
      const items = parseTestimonialLines(data.items_text);
      if (items.length) base.items = items;
      break;
    }
    case 'stats': {
      const items = parseStatLines(data.items_text);
      if (items.length) base.items = items;
      break;
    }
    case 'pricing': {
      const plans = parsePlanLines(data.plans_text);
      if (plans.length) base.plans = plans;
      break;
    }
    case 'faq': {
      const items = parseFaqLines(data.items_text);
      if (items.length) base.items = items;
      break;
    }
    case 'steps': {
      const items = parseStepLines(data.items_text);
      if (items.length) base.items = items;
      break;
    }
    case 'team': {
      const members = parseMemberLines(data.members_text);
      if (members.length) base.members = members;
      break;
    }
    case 'cta':
      if (data.cta_primary) base.cta_primary = data.cta_primary;
      break;
    case 'contact':
      if (data.phone) base.phone = data.phone;
      if (data.email) base.email = data.email;
      if (data.address) base.address = data.address;
      base.show_info = !!(data.phone || data.email || data.address);
      break;
  }

  return base;
}

export function buildBlocksFromSections(sections, businessInfo = {}) {
  const blocks = [];

  const navTpl = getTemplateById('navbar_light');
  if (navTpl) {
    blocks.push({
      ...navTpl.defaultData,
      brand: businessInfo.businessName || 'המותג שלך',
    });
  }

  for (const section of sections) {
    blocks.push(buildBlock(section));
  }

  const footerTpl = getTemplateById('footer_columns');
  if (footerTpl) {
    blocks.push({
      ...footerTpl.defaultData,
      brand: businessInfo.businessName || 'המותג שלך',
    });
  }

  return blocks;
}