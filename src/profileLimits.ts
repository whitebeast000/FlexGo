// Allowed ranges for the profile. Change the numbers here and both screens update.
export const LIMITS = {
  age: { min: 7, max: 120, label: 'age', unit: '' },
  weight: { min: 20, max: 300, label: 'weight', unit: ' kg' },
  height: { min: 100, max: 275, label: 'height', unit: ' cm' },
};

type Values = { name?: string; age?: string; weight?: string; height?: string };

// Returns an error message for each field that is not valid (empty object = all good).
export function checkProfile(v: Values) {
  const errors: { name?: string; age?: string; weight?: string; height?: string } = {};

  if (!(v.name ?? '').trim()) errors.name = 'Enter your name.';

  (['age', 'weight', 'height'] as const).forEach(key => {
    const L = LIMITS[key];
    const raw = (v[key] ?? '').trim();
    const n = Number(raw);
    if (!raw) errors[key] = `Enter your ${L.label}.`;
    else if (!isFinite(n) || n < L.min || n > L.max)
      errors[key] = `${L.label[0].toUpperCase() + L.label.slice(1)} must be between ${L.min} and ${L.max}${L.unit}.`;
  });

  return errors;
}
