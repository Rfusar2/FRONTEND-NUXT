import { defineEventHandler } from 'nuxt/server'
import type { PwMgr} from '~/types'

export default defineEventHandler(async (event)=>{
  const body = await readBody(event)

  const cookie = getCookie(event, 'sessionDashBoard-NUXT')

  const data = await $fetch(`${process.env.NUXT_PUBLIC_BACKEND}/data/pw`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Cookie": "sessionDashBoard-NUXT="+cookie,
    },
    body: { idUser: body.idUser },
  })

  return data
})
