<script setup lang="ts">
import { reactive } from 'vue'

const form = reactive({
  email: '',
  password: ''
})

const loading = ref(false)

const login = async () => {
  loading.value = true

  try {
    console.log(form)

    // Chiamata API
    // await $fetch('/api/auth/login', {
    //   method: 'POST',
    //   body: form
    // })

  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UCard class="w-full max-w-md">
    <template #header>
      <div class="text-center">
        <h1 class="text-2xl font-bold">Login</h1>
        <p class="text-sm text-muted mt-2">
          Accedi al tuo account
        </p>
      </div>
    </template>

    <UForm :state="form" @submit="login" class="space-y-4">

      <UFormField label="Email" name="email">
        <UInput
          v-model="form.email"
          type="email"
          placeholder="email@example.com"
          class="w-full"
        />
      </UFormField>

      <UFormField label="Password" name="password">
        <UInput
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="w-full"
        />
      </UFormField>

      <UButton
        type="submit"
        block
        :loading="loading"
      >
        Accedi
      </UButton>

    </UForm>
  </UCard>
</template>
