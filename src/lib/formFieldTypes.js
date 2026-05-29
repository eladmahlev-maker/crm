// Field type definitions - single source of truth
import {
  Type, Mail, AlignLeft, Hash, CheckSquare, Circle,
  List, Calendar, Upload, Link as LinkIcon, Phone, Star
} from 'lucide-react';

export const FIELD_TYPES = [
  { id: 'text',     label: 'טקסט קצר',  icon: Type,        category: 'basic' },
  { id: 'textarea', label: 'טקסט ארוך', icon: AlignLeft,   category: 'basic' },
  { id: 'email',    label: 'אימייל',    icon: Mail,        category: 'basic' },
  { id: 'phone',    label: 'טלפון',     icon: Phone,       category: 'basic' },
  { id: 'number',   label: 'מספר',      icon: Hash,        category: 'basic' },
  { id: 'url',      label: 'קישור',     icon: LinkIcon,    category: 'basic' },
  { id: 'date',     label: 'תאריך',     icon: Calendar,    category: 'basic' },
  { id: 'select',   label: 'בחירה (רשימה)', icon: List,    category: 'choice' },
  { id: 'radio',    label: 'בחירה יחידה',   icon: Circle,  category: 'choice' },
  { id: 'checkbox', label: 'תיבות סימון',   icon: CheckSquare, category: 'choice' },
  { id: 'rating',   label: 'דירוג כוכבים',  icon: Star,    category: 'choice' },
  { id: 'file',     label: 'העלאת קובץ',    icon: Upload,  category: 'media' },
];

export const getFieldType = (id) => FIELD_TYPES.find(t => t.id === id) || FIELD_TYPES[0];

// Operators for conditional logic
export const CONDITION_OPERATORS = [
  { id: 'equals',       label: 'שווה ל' },
  { id: 'not_equals',   label: 'לא שווה ל' },
  { id: 'contains',     label: 'מכיל' },
  { id: 'not_contains', label: 'לא מכיל' },
  { id: 'is_empty',     label: 'ריק' },
  { id: 'is_not_empty', label: 'לא ריק' },
];

// Evaluate a single conditional logic rule against current form values
export function evaluateCondition(rule, values) {
  if (!rule || !rule.field_id) return true;
  const fieldVal = values[rule.field_id];
  const compareVal = rule.value ?? '';
  const valStr = Array.isArray(fieldVal) ? fieldVal.join(',') : String(fieldVal ?? '');

  let result = false;
  switch (rule.operator) {
    case 'equals':       result = valStr === String(compareVal); break;
    case 'not_equals':   result = valStr !== String(compareVal); break;
    case 'contains':     result = valStr.includes(String(compareVal)); break;
    case 'not_contains': result = !valStr.includes(String(compareVal)); break;
    case 'is_empty':     result = !valStr; break;
    case 'is_not_empty': result = !!valStr; break;
    default: result = true;
  }
  return rule.action === 'hide' ? !result : result;
}

// Generate a unique id (used for fields/pages)
export const genId = (prefix = 'f') =>
  `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Create a new field with sensible defaults for the given type
export function createField(type = 'text') {
  const base = {
    id: genId('field'),
    type,
    label: getFieldType(type).label,
    placeholder: '',
    required: false,
    default_value: '',
  };
  if (['select', 'radio', 'checkbox'].includes(type)) {
    base.options = ['אפשרות 1', 'אפשרות 2', 'אפשרות 3'];
  }
  if (type === 'rating') base.max_rating = 5;
  if (type === 'file') base.accept = 'image/*,application/pdf';
  return base;
}

export function createPage(name = 'עמוד חדש') {
  return { id: genId('page'), name, description: '', fields: [] };
}