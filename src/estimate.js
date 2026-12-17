export const roofing = [
  "Поликарбонат",
  "Металлочерепица",
  "Профлист",
  "Мягкая кровля",
];

// Укажите согласованные с компанией ставки за м² и состав работ.
export const pricing = {
  Поликарбонат: { rate: null, includes: "" },
  Металлочерепица: { rate: null, includes: "" },
  Профлист: { rate: null, includes: "" },
  "Мягкая кровля": { rate: null, includes: "" },
};

export function estimate(length, width, material) {
  const l = Number(length);
  const w = Number(width);
  if (
    !Number.isFinite(l) ||
    !Number.isFinite(w) ||
    l < 0.5 ||
    l > 100 ||
    w < 0.5 ||
    w > 100
  )
    return null;
  const area = Math.round(l * w * 100) / 100;
  const tariff = pricing[material];
  const priced =
    tariff &&
    Number.isFinite(tariff.rate) &&
    tariff.rate > 0 &&
    tariff.includes.trim();
  return {
    area,
    total: priced ? Math.round(area * tariff.rate) : null,
    rate: priced ? tariff.rate : null,
    includes: priced ? tariff.includes : "",
  };
}

export const formatNumber = (value) =>
  new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 }).format(value);
