<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>Find Your <span>Dream Job</span></h1>
        <p>Thousands of jobs available — Find the perfect one for you</p>
        <div class="hero-search">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search jobs..."
            @keyup.enter="handleSearch"
          />
          <button @click="handleSearch">Search</button>
        </div>
      </div>
    </section>

    <!-- Stats -->
    <section class="stats">
      <div class="stats-container">
        <div class="stat-item">
          <h3>500+</h3>
          <p>Jobs Available</p>
        </div>
        <div class="stat-item">
          <h3>200+</h3>
          <p>Companies</p>
        </div>
        <div class="stat-item">
          <h3>10k+</h3>
          <p>Job Seekers</p>
        </div>
      </div>
    </section>

    <!-- Job Types -->
    <section class="job-types">
      <div class="container">
        <h2>Browse by Type</h2>
        <div class="types-grid">
          <div
            v-for="type in jobTypes"
            :key="type.value"
            class="type-card"
            @click="navigateTo(`/jobs?type=${type.value}`)"
          >
            <span class="type-icon">{{ type.icon }}</span>
            <span class="type-name">{{ type.label }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
})

const searchQuery = ref('')

const jobTypes = [
  { value: 'fulltime', label: 'Full Time', icon: '💼' },
  { value: 'parttime', label: 'Part Time', icon: '⏰' },
  { value: 'remote', label: 'Remote', icon: '🏠' },
  { value: 'contract', label: 'Contract', icon: '📝' },
]

function handleSearch() {
  if (searchQuery.value.trim()) {
    navigateTo(`/jobs?search=${searchQuery.value}`)
  }
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
}

.hero {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  padding: 100px 20px;
  text-align: center;
}

.hero-content h1 {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 15px;
}

.hero-content h1 span {
  color: #93c5fd;
}

.hero-content p {
  font-size: 1.2rem;
  opacity: 0.9;
  margin-bottom: 40px;
}

.hero-search {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 10px;
}

.hero-search input {
  flex: 1;
  padding: 14px 20px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
}

.hero-search button {
  padding: 14px 28px;
  background-color: #93c5fd;
  color: #1e3a8a;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s;
}

.hero-search button:hover {
  background-color: #bfdbfe;
}

.stats {
  background-color: #1e3a8a;
  padding: 40px 20px;
}

.stats-container {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
}

.stat-item {
  text-align: center;
  color: white;
}

.stat-item h3 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #93c5fd;
}

.stat-item p {
  font-size: 1rem;
  opacity: 0.8;
}

.job-types {
  padding: 60px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.job-types h2 {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 30px;
  color: #1a1a1a;
  text-align: center;
}

.types-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.type-card {
  background: white;
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.type-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(37,99,235,0.15);
}

.type-icon {
  font-size: 2.5rem;
}

.type-name {
  font-size: 1rem;
  font-weight: 600;
  color: #333;
}
</style>