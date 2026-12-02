// composables/useAuth.ts

//import type { User } from '~/types/user'

export const useAuth = () => {
  const user = useState<{
    name: string
    rule: 'admin' | 'user'

  } | null>('auth-user', () => null)
  const loading = useState<boolean>('auth-loading', () => false)

  const isLogged = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.role === 'admin')

  // Recupera l'utente dalla sessione
  const fetchUser = async () => {
    //try {
    //  user.value = await $fetch<User>('/api/auth/me', {
    //    credentials: 'include'
    //  })
    //} catch {
    //  user.value = null
    //}
    user.value={
      name: 'Riccardo Fusaro',
      rule: 'user',
    }
  }

  // Login
  const login = async (email: string, password: string) => {
    loading.value = true

    try {
      //await $fetch('/api/auth/login', {
      //  method: 'POST',
      //  body: { email, password },
      //  credentials: 'include'
      //})

      await fetchUser()

      if (!user.value) {
        throw new Error('Impossibile recuperare la sessione')
      }

      await navigateTo('/dashboard')
    } finally {
      loading.value = false
    }
  }

  // Logout
  //const logout = async () => {
  //  loading.value = true

  //  try {
  //    await $fetch('/api/auth/logout', {
  //      method: 'POST',
  //      credentials: 'include'
  //    })
  //  } finally {
  //    user.value = null
  //    loading.value = false
  //    await navigateTo('/login')
  //  }
  //}

  return {
    user,
    loading,
    isLogged,
    isAdmin,
    //login,
    //logout,
    fetchUser
  }
}
