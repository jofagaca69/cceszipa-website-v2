// Fechas en español de Colombia con nombre completo (manual p. 5: "viernes 14 de noviembre").
// Las fechas del contenido se escriben sin hora (2027-05-09) y se leen en UTC para no correrse un día.
const opts = { timeZone: 'UTC' } as const;

export const fecha = (d: Date) =>
  d.toLocaleDateString('es-CO', { ...opts, day: 'numeric', month: 'long', year: 'numeric' });

export const fechaLarga = (d: Date) =>
  d.toLocaleDateString('es-CO', { ...opts, weekday: 'long', day: 'numeric', month: 'long' });

export const mesAnio = (d: Date) => {
  const s = d.toLocaleDateString('es-CO', { ...opts, month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export const iso = (d: Date) => d.toISOString().slice(0, 10);
