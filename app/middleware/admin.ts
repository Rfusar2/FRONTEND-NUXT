export default defineNuxtRouteMiddleware(async () => {
  const { user } = useAuth()

  if (!user.value) {
    return navigateTo('/login')
  }

  if (user.value.rule !== 'admin') {
    return navigateTo('/')
  }
})
