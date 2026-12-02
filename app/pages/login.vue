<script setup lang="ts">
const { login, loading } = useAuth()

definePageMeta({
  middleware: ['guest'],
  layout: 'auth'
})

const form = reactive({
  email: '',
  password: ''
})

const submit = async () => {
  //await login(form.email, form.password)
}
</script>

<template>
  <UForm :state="form" @submit="submit">
    <UFormField label="Email">
      <UInput v-model="form.email" type="email" />
    </UFormField>

    <UFormField label="Password">
      <UInput v-model="form.password" type="password" />
    </UFormField>

    <UButton type="submit" :loading="loading" block>
      Accedi
    </UButton>
  </UForm>
</template>
