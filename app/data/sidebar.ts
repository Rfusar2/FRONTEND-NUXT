export const linksSidebarUser = [[{
  label: 'Home',
  icon: 'i-lucide-house',
  to: '/visiteMediche'

}]] satisfies NavigationMenuItem[][]

export const linksSidebarAdmin = [[{
  label: 'Home',
  icon: 'i-lucide-house',
  onSelect: () => {
    open.value = false
  },
  type: 'trigger',
  children: [{
    label: 'Visite Mediche',
    to: '/visiteMediche',
    exact: true,
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Pagamenti',
    to: '/pagamenti',
    onSelect: () => {
      open.value = false
    }
  }]
}, {
  label: 'Cerca Investimenti',
  icon: 'i-lucide-inbox',
  onSelect: () => {
    open.value = false
  },
  type: 'trigger',
  children: [{
    label: 'BTP-BOT',
    to: '/settings',
    exact: true,
    onSelect: () => {
      open.value = false
    }
  }, {
    label: 'Azioni',
    to: '/settings/members',
    onSelect: () => {
      open.value = false
    }
  }]
}, {
  label: 'Password Manager',
  icon: 'i-lucide-users',
  to: '/pwmgr',
  onSelect: () => {
    open.value = false
  }
}
]] satisfies NavigationMenuItem[][]
