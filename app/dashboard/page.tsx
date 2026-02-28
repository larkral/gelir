import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { SummaryCards } from "@/components/summary-cards"
import { TransactionTable } from "@/components/transaction-table"
import { FilterBar } from "@/components/filter-bar"
import { AddTransactionDialog } from "@/components/add-transaction-dialog"
import type { Transaction } from "@/lib/constants"

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{
    month?: string
    year?: string
    type?: string
    category?: string
    payment_method?: string
  }>
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const params = await searchParams

  // Build query with filters
  let query = supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })

  if (params.type) {
    query = query.eq("type", params.type)
  }

  if (params.category) {
    query = query.eq("category", params.category)
  }

  if (params.payment_method) {
    query = query.eq("payment_method", params.payment_method)
  }

  // Filter by month/year using date range
  if (params.month || params.year) {
    const year = params.year
      ? parseInt(params.year)
      : new Date().getFullYear()
    const month = params.month ? parseInt(params.month) : null

    if (month) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0) // last day of month
      query = query
        .gte("date", startDate.toISOString().split("T")[0])
        .lte("date", endDate.toISOString().split("T")[0])
    } else {
      query = query
        .gte("date", `${year}-01-01`)
        .lte("date", `${year}-12-31`)
    }
  }

  const { data: transactions } = await query

  const typedTransactions = (transactions as Transaction[]) || []

  // Calculate summary (using TRY as default display currency)
  const totalIncome = typedTransactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0)

  const totalExpense = typedTransactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0)

  return (
    <div className="min-h-svh bg-background">
      <DashboardHeader email={user.email || ""} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col gap-6">
          {/* Summary Cards */}
          <SummaryCards
            totalIncome={totalIncome}
            totalExpense={totalExpense}
            currency="TRY"
          />

          {/* Filters + Add Button */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <FilterBar />
            <div className="shrink-0">
              <AddTransactionDialog />
            </div>
          </div>

          {/* Transactions Table */}
          <TransactionTable transactions={typedTransactions} />
        </div>
      </main>
    </div>
  )
}
