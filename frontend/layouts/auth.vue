<template>
  <div class="auth-layout">
    <!-- Sirf Logo -->
    <div class="auth-header">
      <NuxtLink to="/" class="auth-logo">
        💼 Job Portal
      </NuxtLink>
    </div>

    <!-- Page Content Yahan Aayega -->
    <main class="auth-main">
      <slot />
    </main>
  </div>
</template>

<script setup>
// Kuch nahi — Simple layout hai
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background-color: #f5f7ff;
  display: flex;
  flex-direction: column;
}

.auth-header {
  padding: 20px;
  text-align: center;
}

.auth-logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2563eb;
  text-decoration: none;
}

.auth-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}
</style>