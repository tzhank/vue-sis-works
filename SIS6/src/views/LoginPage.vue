<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const auth = useAuthStore()

const form = reactive({ email: '', password: '' })
const error = ref('')

function onLogin() {
  if (form.email.trim() === '' || form.password === '') {
    error.value = 'Please enter email and password'
    return
  }
  if (!form.email.includes('@')) {
    error.value = 'Email is not valid'
    return
  }

  if (auth.login(form.email, form.password)) {
    router.push('/')
  } else {
    error.value = 'Wrong email or password'
  }
}
</script>

<template>
  <div class="login-box">
    <h1>Task Manager</h1>

    <a-card title="Login">
      <a-form :model="form" layout="vertical" @finish="onLogin">
        <a-form-item label="Email">
          <a-input v-model:value="form.email" placeholder="student@kbtu.kz" />
        </a-form-item>

        <a-form-item label="Password">
          <a-input-password v-model:value="form.password" placeholder="Password" />
        </a-form-item>

        <a-alert v-if="error" :message="error" type="error" show-icon style="margin-bottom: 16px" />

        <a-button type="primary" html-type="submit" block>Login</a-button>
      </a-form>

      <p class="hint">Demo account: student@kbtu.kz / 123456</p>
    </a-card>
  </div>
</template>

<style>
.login-box {
  max-width: 400px;
  margin: 60px auto 0;
}
.hint {
  margin: 16px 0 0;
  color: #888;
  font-size: 13px;
  text-align: center;
}
</style>
