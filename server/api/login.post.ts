import { defineEventHandler, readBody, createError } from 'h3'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body?.name || !body?.password) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Username and password are required'
    })
  }

  try {
    const response = await fetch(
      `${process.env.NUXT_PUBLIC_BACKEND}/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: body.name,
          password: body.password
        })
      }
    )

    if (!response.ok) {
      throw createError({
        statusCode: response.status,
        statusMessage: 'Authentication failed'
      })
    }

      const cookies = response.headers.getSetCookie()
      appendResponseHeader(event, 'Set-Cookie', cookies[0])

    return await response.json()

  } catch (error: any) {
    if (error.statusCode) {
      throw error
    }

    throw createError({
      statusCode: 502,
      statusMessage: 'Backend unavailable'
    })
  }
})
