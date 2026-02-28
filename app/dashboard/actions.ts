"use server"

import { createClient } from "@/lib/supabase/server"
import { revalidatePath } from "next/cache"

export async function addTransaction(formData: FormData) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Not authenticated" }
  }

  const type = formData.get("type") as string
  const category = formData.get("category") as string
  const amount = parseFloat(formData.get("amount") as string)
  const currency = formData.get("currency") as string
  const paymentMethod = formData.get("payment_method") as string
  const note = (formData.get("note") as string) || null
  const date = formData.get("date") as string

  if (!type || !category || !amount || !currency || !paymentMethod || !date) {
    return { error: "All required fields must be filled" }
  }

  if (amount <= 0) {
    return { error: "Amount must be greater than zero" }
  }

  const { error } = await supabase.from("transactions").insert({
    user_id: user.id,
    type,
    category,
    amount,
    currency,
    payment_method: paymentMethod,
    note,
    date,
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard")
  return { success: true }
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Not authenticated" }
  }

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath("/dashboard")
  return { success: true }
}
