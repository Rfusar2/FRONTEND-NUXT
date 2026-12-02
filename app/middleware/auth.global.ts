export default defineNuxtRouteMiddleware(async (to) => {
  const { user, fetchUser } = useAuth()

  const publicPages = ['/login']

  if (publicPages.includes(to.path)) {
    if (!user.value) {
      await fetchUser()
    }

    if (user.value) {
      return navigateTo('/')
    }

    return
  }

  if (!user.value) {
    await fetchUser()
  }

  if (!user.value) {
    return navigateTo('/login')
  }
})
