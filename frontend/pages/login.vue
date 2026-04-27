<template>
  <div class="login-page">
    <div class="login-card">
      <h1>Welcome Back 👋</h1>
      <p class="subtitle">Login to your account</p>

      <!-- Error -->
      <div v-if="authStore.error" class="error-box">
        {{ authStore.error }}
      </div>

      <!-- Form -->
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Email</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button
          type="submit"
          class="btn-login"
          :disabled="authStore.isLoading"
        >
          {{ authStore.isLoading ? 'Logging in...' : 'Login' }}
        </button>
      </form>

      <p class="register-link">
        Don't have an account?
        <NuxtLink to="/register">Register here</NuxtLink>
      </p>

      <!-- Test Accounts -->
      <div class="test-accounts">
        <p>Test Accounts:</p>
        <small>JobSeeker: saad@gmail.com / Test1234!</small>
        <small>Employer: ali@gmail.com / Test1234!</small>
        <small>Admin: admin@gmail.com / Test1234!</small>
      </div>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const authStore = useAuthStore()

const form = ref({
  email: '',
  password: '',
})

async function handleLogin() {
  authStore.login(form.value)
  if (!authStore.error) {
    if (authStore.isAdmin) {
      navigateTo('/admin/dashboard')
    } else if (authStore.isEmployer) {
      navigateTo('/employer/dashboard')
    } else {
      navigateTo('/jobs')
    }
  }
}
</script>

<style scoped>
.login-page {
  width: 100%;
  max-width: 420px;
}

.login-card {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

h1 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}

.subtitle {
  color: #666;
  margin-bottom: 30px;
}

.error-box {
  background-color: #fff0f0;
  border: 1px solid #ffcccc;
  color: #cc0000;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.form-group input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-group input:focus {
  border-color: #2563eb;
}

.btn-login {
  width: 100%;
  padding: 13px;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-login:hover {
  background-color: #1d4ed8;
}

.btn-login:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}

.register-link {
  text-align: center;
  margin-top: 20px;
  color: #666;
  font-size: 0.9rem;
}

.register-link a {
  color: #2563eb;
  font-weight: 600;
}

.test-accounts {
  margin-top: 20px;
  padding: 15px;
  background-color: #f8faff;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.test-accounts p {
  font-size: 0.85rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.test-accounts small {
  font-size: 0.8rem;
  color: #666;
}
</style>