import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatAmount } from "@/lib/constants"
import { TrendingUp, TrendingDown, Wallet } from "lucide-react"

interface SummaryCardsProps {
  totalIncome: number
  totalExpense: number
  currency: string
}

export function SummaryCards({
  totalIncome,
  totalExpense,
  currency,
}: SummaryCardsProps) {
  const netBalance = totalIncome - totalExpense

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Income
          </CardTitle>
          <TrendingUp className="h-4 w-4 text-emerald-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-emerald-600">
            {formatAmount(totalIncome, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Expenses
          </CardTitle>
          <TrendingDown className="h-4 w-4 text-red-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-red-600">
            {formatAmount(totalExpense, currency)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Net Balance
          </CardTitle>
          <Wallet className="h-4 w-4 text-foreground" />
        </CardHeader>
        <CardContent>
          <p
            className={`text-2xl font-bold ${
              netBalance >= 0 ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {netBalance >= 0 ? "" : "-"}
            {formatAmount(Math.abs(netBalance), currency)}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
