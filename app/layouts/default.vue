<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui'

const route = useRoute()
const toast = useToast()
const {user} = useAuth()

const open = ref(false)

import {linksSidebarUser, linksSidebarAdmin} from '~/data/sidebar'

const links = user.value.rule=="admin" ? linksSidebarAdmin : linksSidebarUser

//const links = [[{
//  label: 'Home',
//  icon: 'i-lucide-house',
//  onSelect: () => {
//    open.value = false
//  },
//  type: 'trigger',
//  children: [{
//    label: 'Visite Mediche',
//    to: '/visiteMediche',
//    exact: true,
//    onSelect: () => {
//      open.value = false
//    }
//  }, {
//    label: 'Pagamenti',
//    to: '/pagamenti',
//    onSelect: () => {
//      open.value = false
//    }
//  }]
//}, {
//  label: 'Cerca Investimenti',
//  icon: 'i-lucide-inbox',
//  onSelect: () => {
//    open.value = false
//  },
//  type: 'trigger',
//  children: [{
//    label: 'BTP-BOT',
//    to: '/settings',
//    exact: true,
//    onSelect: () => {
//      open.value = false
//    }
//  }, {
//    label: 'Azioni',
//    to: '/settings/members',
//    onSelect: () => {
//      open.value = false
//    }
//  }]
//}, {
//  label: 'Password Manager',
//  icon: 'i-lucide-users',
//  to: '/pwmgr',
//  onSelect: () => {
//    open.value = false
//  }
//}]] satisfies NavigationMenuItem[][]

const groups = computed(() => [{
  id: 'links',
  label: 'Go to',
  items: links.flat()
}, {
  id: 'code',
  label: 'Code',
  items: [{
    id: 'source',
    label: 'View page source',
    icon: 'i-simple-icons-github',
    to: `https://github.com/nuxt-ui-templates/dashboard/blob/main/app/pages${route.path === '/' ? '/index' : route.path}.vue`,
    target: '_blank'
  }]
}])

//onMounted(async () => {
//  const cookie = useCookie('cookie-consent')
//  if (cookie.value === 'accepted') {
//    return
//  }
//
//  toast.add({
//    title: 'We use first-party cookies to enhance your experience on our website.',
//    duration: 0,
//    close: false,
//    actions: [{
//      label: 'Accept',
//      color: 'neutral',
//      variant: 'outline',
//      onClick: () => {
//        cookie.value = 'accepted'
//      }
//    }, {
//      label: 'Opt out',
//      color: 'neutral',
//      variant: 'ghost'
//    }]
//  })
//})
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar
      id="default"
      v-model:open="open"
      collapsible
      resizable
      class="bg-elevated/25"
      :ui="{ footer: 'lg:border-t lg:border-default' }"
    >
      <template #header="{ collapsed }">
        <TeamsMenu :collapsed="collapsed" />
      </template>

      <template #default="{ collapsed }">
        <UDashboardSearchButton :collapsed="collapsed" class="bg-transparent ring-default" />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[0]"
          orientation="vertical"
          tooltip
          popover
        />

        <UNavigationMenu
          :collapsed="collapsed"
          :items="links[1]"
          orientation="vertical"
          tooltip
          class="mt-auto"
        />
      </template>

      <template #footer="{ collapsed }">
        <UserMenu :collapsed="collapsed" />
      </template>
    </UDashboardSidebar>

    <UDashboardSearch :groups="groups" />

    <slot />

    <NotificationsSlideover />
  </UDashboardGroup>
</template>
