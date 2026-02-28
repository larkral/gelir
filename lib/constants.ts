export const INCOME_CATEGORIES = [
  "Sales",
  "Service Revenue",
  "Cash Collection",
  "Card Collection",
  "Wire Transfer/EFT",
  "Other Revenue",
] as const

export const EXPENSE_CATEGORIES = [
  "Rent",
  "Invoices",
  "Personnel",
  "Fuel",
  "Material Purchase",
  "Maintenance/Repair",
  "Taxes",
  "Commission",
  "Meals",
  "Other Expenses",
] as const

export const PAYMENT_METHODS = [
  "Cash",
  "Credit Card",
  "Debit Card",
  "Bank Transfer",
  "EFT",
  "Digital Wallet",
  "Check",
  "Other",
] as const

export const CURRENCIES = [
  { code: "TRY", symbol: "₺", label: "Turkish Lira" },
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
] as const

export type TransactionType = "income" | "expense"

export type Transaction = {
  id: string
  user_id: string
  type: TransactionType
  category: string
  amount: number
  currency: string
  payment_method: string
  note: string | null
  date: string
  created_at: string
}

export function getCurrencySymbol(code: string): string {
  const currency = CURRENCIES.find((c) => c.code === code)
  return currency?.symbol ?? code
}

export function formatAmount(amount: number, currencyCode: string): string {
  const symbol = getCurrencySymbol(currencyCode)
  return `${symbol}${amount.toLocaleString("tr-TR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}
