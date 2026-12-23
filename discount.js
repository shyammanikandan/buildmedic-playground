// Takes 10% off orders above 100.
export function applyDiscount(total) {
  return total > 100 ? total * 0.8 : total;
}
