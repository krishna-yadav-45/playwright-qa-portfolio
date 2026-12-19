const round2 = (n: number) => Math.round(n * 100) / 100;

export function expectedTotals(prices: number[]) {
  const subtotal = prices.reduce((sum, p) => sum + p, 0);
  const tax = round2(subtotal * 0.08);
  const total = round2(subtotal + tax);
  return {
    subtotal: subtotal.toFixed(2),
    tax: tax.toFixed(2),
    total: total.toFixed(2),
  };
}
