// Règles de mot de passe partagées (profil) : 8 caractères, une majuscule, une minuscule, un chiffre.
export const PASSWORD_RULES = [
  { key: "length", label: "8 caractères minimum", test: (p) => p.length >= 8 },
  { key: "upper", label: "Une majuscule", test: (p) => /[A-Z]/.test(p) },
  { key: "lower", label: "Une minuscule", test: (p) => /[a-z]/.test(p) },
  { key: "digit", label: "Un chiffre", test: (p) => /[0-9]/.test(p) },
];

const LEVELS = [
  { label: "Très faible", className: "very-weak" },
  { label: "Faible", className: "weak" },
  { label: "Moyen", className: "medium" },
  { label: "Bien", className: "good" },
  { label: "Fort", className: "strong" },
];

/** @param {string} password */
export function checkPassword(password) {
  const rules = PASSWORD_RULES.map((rule) => ({
    ...rule,
    ok: rule.test(password),
  }));
  const score = rules.filter((r) => r.ok).length;
  return {
    rules,
    score,
    valid: score === rules.length,
    level: LEVELS[score],
  };
}

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
