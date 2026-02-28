"use client"

import { useTransition } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { type Transaction, formatAmount } from "@/lib/constants"
import { deleteTransaction } from "@/app/dashboard/actions"
import { Trash2 } from "lucide-react"
import { format } from "date-fns"

interface TransactionTableProps {
  transactions: Transaction[]
}

function DeleteButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition()

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 text-muted-foreground hover:text-destructive"
      disabled={isPending}
      onClick={() => {
        startTransition(async () => {
          await deleteTransaction(id)
        })
      }}
    >
      <Trash2 className="h-4 w-4" />
      <span className="sr-only">Delete transaction</span>
    </Button>
  )
}

export function TransactionTable({ transactions }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground">No transactions found.</p>
        <p className="text-sm text-muted-foreground">
          Add your first transaction to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-md border overflow-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Payment Method</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>Note</TableHead>
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t) => (
            <TableRow key={t.id}>
              <TableCell className="whitespace-nowrap">
                {format(new Date(t.date), "dd/MM/yyyy")}
              </TableCell>
              <TableCell>
                <Badge
                  variant={t.type === "income" ? "default" : "destructive"}
                  className={
                    t.type === "income"
                      ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-100"
                      : "bg-red-100 text-red-800 hover:bg-red-100"
                  }
                >
                  {t.type === "income" ? "Income" : "Expense"}
                </Badge>
              </TableCell>
              <TableCell>{t.category}</TableCell>
              <TableCell>{t.payment_method}</TableCell>
              <TableCell
                className={`text-right font-medium whitespace-nowrap ${
                  t.type === "income" ? "text-emerald-600" : "text-red-600"
                }`}
              >
                {t.type === "income" ? "+" : "-"}
                {formatAmount(Number(t.amount), t.currency)}
              </TableCell>
              <TableCell className="max-w-48 truncate text-muted-foreground">
                {t.note || "-"}
              </TableCell>
              <TableCell>
                <DeleteButton id={t.id} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
