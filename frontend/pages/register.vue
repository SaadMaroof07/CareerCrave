<template>
  <div class="register-page">
    <div class="register-card">
      <h1>Create Account 💼</h1>
      <p class="subtitle">Join thousands of job seekers</p>

      <!-- Error -->
      <div v-if="authStore.error" class="error-box">
        {{ authStore.error }}
      </div>

      <!-- Success -->
      <div v-if="success" class="success-box">
        Account created! Please login.
      </div>

      <!-- Form -->
      <form @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Full Name</label>
          <input
            v-model="form.name"
            type="text"
            placeholder="Enter your full name"
            required
          />
        </div>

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

        <div class="form-group">
          <label>I am a:</label>
          <select v-model="form.role" required>
            <option value="jobseeker">Job Seeker</option>
            <option value="employer">Employer</option>
          </select>
        </div>

        <button
          type="submit"
          class="btn-register"
          :disabled="authStore.isLoading"
        >
          {{ authStore.isLoading ? 'Creating...' : 'Create Account' }}
        </button>
      </form>

      <p class="login-link">
        Already have an account?
        <NuxtLink to="/login">Login here</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'auth',
  middleware: ['guest'],
})

const authStore = useAuthStore()
const success = ref(false)

const form = ref({
  name: '',
  email: '',
  password: '',
  role: 'jobseeker',
})

function handleRegister() {
  authStore.register(form.value)
  if (!authStore.error) {
    success.value = true
    setTimeout(() => {
      navigateTo('/login')
    }, 2000)
  }
}
</script>

<style scoped>
.register-page {
  width: 100%;
  max-width: 440px;
}

.register-card {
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

.success-box {
  background-color: #f0fff4;
  border: 1px solid #c6f6d5;
  color: #276749;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
  text-align: center;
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

.form-group input,
.form-group select {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #2563eb;
}

.btn-register {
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

.btn-register:hover {
  background-color: #1d4ed8;
}

.btn-register:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}

.login-link {
  text-align: center;
  margin-top: 20px;
  color: #666;
  font-size: 0.9rem;
}

.login-link a {
  color: #2563eb;
  font-weight: 600;
}
</style>