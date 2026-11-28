import { defineEventHandler } from 'nuxt/server'
import type { Payment } from '~/types'

import { formattedDate, formattedAmount } from '../../app/utils/index'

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
