// composables/useAuth.ts

//import type { User } from '~/types/user'

export const useAuth = () => {
  const user = useState<{
    idUser: string
    name: string
    role: 'admin' | 'user'

  } | null>('auth-user', () => null)
  const loading = useState<boolean>('auth-loading', () => false)

  const isLogged = computed(() => !!user.value)
  const isAdmin = computed(() => user.value?.rule === 'admin')

  // Recupera l'utente dalla sessione
const fetchUser = async () => {
  try {
    user.value = await $fetch("/api/session", {
      method: 'POST',
      body: {id: user.value?.idUser},
      credentials: 'include',
    })

  } catch (error) {
    user.value = null
    console.log('Errore fetchUser:', error)
  }
}
  // Login
  const login = async (name: string, password: string) => {
    loading.value = true

    try {
      user.value = await $fetch<{ idUser: number }>('/api/login', {
        method: 'POST',
        body: { name, password },
        credentials: 'include'
      })


      await fetchUser()

      if (!user.value) {
        throw new Error('Impossibile recuperare la sessione')
      }


      await navigateTo('/')

    } catch (error) {
      console.error('Login error:', error)
      throw error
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
    login,
    //logout,
    fetchUser
  }
}
