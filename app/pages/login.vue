<script setup lang="ts">
const { login, loading } = useAuth()

definePageMeta({
  middleware: ['guest'],
  layout: 'auth'
})

const form = reactive({
  name: '',
  password: ''
})

const submit = async () => {
  console.log(form.name, form.password)
  await login(form.name, form.password)
}
</script>

<template>
  <UForm :state="form" @submit.prevent="submit">
    <UFormField label="Email" class="mb-4">
      <UInput v-model="form.name" />
    </UFormField>

    <UFormField label="Password" class="mb-4">
      <UInput v-model="form.password" type="password" />
    </UFormField>

    <UButton type="submit" :loading="loading" block>
      Accedi
    </UButton>
  </UForm>
</template>
