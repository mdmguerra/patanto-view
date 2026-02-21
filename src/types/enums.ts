export const CAMPOS_APLICACION = [
  'health',
  'agriculture',
  'education',
  'transportation',
  'energy',
  'manufacturing',
  'finance',
  'security',
  'communications',
  'entertainment',
  'other'
] as const;

export type CampoAplicacion = typeof CAMPOS_APLICACION[number];
