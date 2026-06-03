/** العملة الافتراضية — دينار أردني */
export const CURRENCY_SYMBOL = "د.أ";
export const CURRENCY_NAME = "دينار أردني";

export function formatPrice(amount: number) {
  return `${Number(amount)} ${CURRENCY_SYMBOL}`;
}
