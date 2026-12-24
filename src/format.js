export const euro = (n) => `${Number(n ?? 0).toFixed(2)} €`;
export const jour = (d) => (d ? new Date(d).toLocaleDateString('fr-FR') : '-');
