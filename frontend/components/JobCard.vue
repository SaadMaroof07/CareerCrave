<template>
  <div class="job-card" @click="goToDetail">
    <!-- Company Info -->
    <div class="job-header">
      <div class="company-logo">
        {{ job.company.charAt(0) }}
      </div>
      <div class="company-info">
        <h3 class="job-title">{{ job.title }}</h3>
        <p class="company-name">{{ job.company }}</p>
      </div>
      <span class="job-type" :class="job.type">
        {{ job.type }}
      </span>
    </div>

    <!-- Job Details -->
    <div class="job-details">
      <span> {{ job.location }}</span>
      <span> {{ job.salary }}</span>
      <span> {{ job.experience }}</span>
    </div>

    <!-- Tags -->
    <div class="job-tags">
      <span
        v-for="tag in job.tags"
        :key="tag"
        class="tag"
      >
        {{ tag }}
      </span>
    </div>

    <!-- Footer -->
    <div class="job-footer">
      <span class="job-date">{{ job.postedDate }}</span>
      <button class="btn-apply" @click.stop="goToDetail">
        View Job
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  job: {
    type: Object,
    required: true,
  },
})

const router = useRouter()

function goToDetail() {
  navigateTo(`/jobs/${props.job.id}`)
}
</script>

<style scoped>
.job-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #f0f0f0;
}

.job-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.job-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 15px;
}

.company-logo {
  width: 48px;
  height: 48px;
  background-color: #eff6ff;
  color: #2563eb;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  font-weight: 700;
  flex-shrink: 0;
}

.company-info {
  flex: 1;
}

.job-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 3px;
}

.company-name {
  font-size: 0.85rem;
  color: #666;
}

.job-type {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: capitalize;
}

.job-type.fulltime {
  background-color: #d1fae5;
  color: #065f46;
}

.job-type.parttime {
  background-color: #fef3c7;
  color: #92400e;
}

.job-type.remote {
  background-color: #ede9fe;
  color: #5b21b6;
}

.job-type.contract {
  background-color: #fee2e2;
  color: #991b1b;
}

.job-details {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.job-details span {
  font-size: 0.85rem;
  color: #555;
}

.job-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

.tag {
  background-color: #eff6ff;
  color: #2563eb;
  padding: 3px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 500;
}

.job-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #f0f0f0;
  padding-top: 15px;
}

.job-date {
  font-size: 0.8rem;
  color: #999;
}

.btn-apply {
  background-color: #2563eb;
  color: white;
  padding: 8px 18px;
  border: none;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-apply:hover {
  background-color: #1d4ed8;
}
</style>