import { defineEventHandler } from 'nuxt/server'
import type { Payment } from '~/types'

const formattedDate = (date: Date) =>
  new Intl.DateTimeFormat('it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)

const formattedAmount = (amount: number) =>
  new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount)

const customers: Payment[] = [
  {
    provider: 'Tassa Condominiale',
    status: 'Pagato',
    date: formattedDate(new Date(2026, 9, 23)),
    amount: formattedAmount(70.50),
  },
  {
    provider: 'Assicurazione Generali',
    status: 'Da Pagare',
    date: formattedDate(new Date(2026, 8, 12)),
    amount: formattedAmount(1350.70),
  },
]

export default defineEventHandler(() => {
  return customers
})
