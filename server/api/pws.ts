import { defineEventHandler } from 'nuxt/server'
import type { PwMgr} from '~/types'

const customers: PwMgr[] = [
  {
    site: "Google",
    password: "asdboi",
    lastUpdate: "5 msei fa"
  },
  {
    site: "Google",
    password: "asdboi",
    lastUpdate: "5 msei fa",
    link: "https://email.com"
  },
  {
    site: "Google",
    password: "asdboi",
    lastUpdate: "5 msei fa"
  },
  {
    site: "Google",
    password: "asdboi",
    lastUpdate: "5 msei fa"
  },
]

export default defineEventHandler(async () => {
  return customers
})
