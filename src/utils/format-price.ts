export function formatPrice(priceUZS: number): string {
  return `${String(priceUZS).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}
