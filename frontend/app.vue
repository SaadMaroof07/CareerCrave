<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
const authStore = useAuthStore()
authStore.initAuth()

// Sirf browser mein
if (process.client) {
  authStore.initAuth()
}
</script>


<!-- <NuxtLayout>
// Vue mein App.vue mein tha:
// <Navbar />
// <RouterView />
//
// Nuxt mein:
// NuxtLayout → layouts/ folder se layout lo
// Har page apna layout choose karta hai

<NuxtPage />
// Vue mein RouterView tha
// Jo bhi active page hai woh yahan dikhe
// pages/ folder se automatic -->