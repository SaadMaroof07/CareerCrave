<template>
  <div class="layout-wrapper">
    <!-- Navbar -->
    <nav class="navbar">
      <div class="nav-container">
        <NuxtLink to="/" class="logo">Job Portal</NuxtLink>
        <div class="nav-links">
          <NuxtLink to="/">Home</NuxtLink>
          <NuxtLink to="/jobs">Jobs</NuxtLink>
          <NuxtLink v-if="!authStore.user" to="/login">Login</NuxtLink>
          <NuxtLink v-if="!authStore.user" to="/register">Register</NuxtLink>
          <div v-if="authStore.user" class="user-menu">
            <span>{{ authStore.user.name }}</span>
            <button @click="handleLogout">Logout</button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Page Content -->
    <main class="page-content">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>&copy; 2024 Job Portal. All rights reserved.</p>
    </footer>
  </div>
</template>

<script setup>
import { useAuthStore } from '~/stores/auth'

const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  navigateTo('/login')
}
</script>

<style scoped>
.layout-wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.navbar {
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.nav-links a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #2563eb;
}

.user-menu {
  display: flex;
  gap: 1rem;
  align-items: center;
}

.user-menu button {
  background: #2563eb;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
}

.page-content {
  flex: 1;
}

.footer {
  background: #f3f4f6;
  padding: 2rem;
  text-align: center;
  margin-top: auto;
  color: #666;
}
</style>
