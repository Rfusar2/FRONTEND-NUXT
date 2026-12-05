import { defineEventHandler, readBody, createError } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body?.id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'User ID required'
    })
  }

  try {
    const config = useRuntimeConfig(event)

    const res = await fetch(`${process.env.NUXT_PUBLIC_BACKEND}/session`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id: body.id })
    })

    if (!res.ok) {
      throw createError({
        statusCode: res.status,
        statusMessage: 'Session not found'
      })
    }

    return await res.json()

  } catch (error: any) {
    if (error.statusCode) throw error

    throw createError({
      statusCode: 502,
      statusMessage: 'Backend unavailable'
    })
  }
})
