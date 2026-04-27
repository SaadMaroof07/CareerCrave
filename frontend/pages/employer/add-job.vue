<template>
  <div class="add-job-page">
    <div class="container">
      <div class="page-header">
        <button class="btn-back" @click="navigateTo('/employer/dashboard')">
          ← Back
        </button>
        <h1>Post New Job</h1>
      </div>

      <!-- Error -->
      <div v-if="jobStore.error" class="error-box">
        {{ jobStore.error }}
      </div>

      <!-- Form -->
      <form @submit.prevent="handleSubmit" class="job-form">
        <div class="form-row">
          <div class="form-group">
            <label>Job Title</label>
            <input
              v-model="form.title"
              type="text"
              placeholder="e.g. Frontend Developer"
              required
            />
          </div>
          <div class="form-group">
            <label>Company Name</label>
            <input
              v-model="form.company"
              type="text"
              placeholder="e.g. Google"
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Job Type</label>
            <select v-model="form.type" required>
              <option value="">Select Type</option>
              <option value="fulltime">Full Time</option>
              <option value="parttime">Part Time</option>
              <option value="remote">Remote</option>
              <option value="contract">Contract</option>
            </select>
          </div>
          <div class="form-group">
            <label>Location</label>
            <input
              v-model="form.location"
              type="text"
              placeholder="e.g. Remote / New York"
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Salary Range</label>
            <input
              v-model="form.salary"
              type="text"
              placeholder="e.g. $3000 - $5000/month"
              required
            />
          </div>
          <div class="form-group">
            <label>Experience Required</label>
            <input
              v-model="form.experience"
              type="text"
              placeholder="e.g. 2-3 years"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label>Job Description</label>
          <textarea
            v-model="form.description"
            rows="4"
            placeholder="Describe the job role..."
            required
          ></textarea>
        </div>

        <div class="form-group">
          <label>Requirements</label>
          <div
            v-for="(req, index) in form.requirements"
            :key="index"
            class="requirement-row"
          >
            <input
              v-model="form.requirements[index]"
              type="text"
              :placeholder="`Requirement ${index + 1}`"
            />
            <button
              type="button"
              class="btn-remove"
              @click="removeRequirement(index)"
            >
              ✕
            </button>
          </div>
          <button
            type="button"
            class="btn-add-req"
            @click="addRequirement"
          >
            + Add Requirement
          </button>
        </div>

        <div class="form-group">
          <label>Tags (Skills)</label>
          <div class="tags-input">
            <span
              v-for="(tag, index) in form.tags"
              :key="index"
              class="tag"
            >
              {{ tag }}
              <button type="button" @click="removeTag(index)">✕</button>
            </span>
            <input
              v-model="tagInput"
              type="text"
              placeholder="Add skill + Enter"
              @keyup.enter="addTag"
            />
          </div>
        </div>

        <button
          type="submit"
          class="btn-submit"
          :disabled="jobStore.isLoading"
        >
          {{ jobStore.isLoading ? 'Posting...' : 'Post Job' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'default',
  middleware: ['auth', 'employer'],
})

const jobStore = useJobStore()
const authStore = useAuthStore()
const tagInput = ref('')

const form = ref({
  title: '',
  company: '',
  type: '',
  location: '',
  salary: '',
  experience: '',
  description: '',
  requirements: [''],
  tags: [],
})

function addRequirement() {
  form.value.requirements.push('')
}

function removeRequirement(index) {
  form.value.requirements.splice(index, 1)
}

function addTag() {
  if (tagInput.value.trim()) {
    form.value.tags.push(tagInput.value.trim())
    tagInput.value = ''
  }
}

function removeTag(index) {
  form.value.tags.splice(index, 1)
}

function handleSubmit() {
  jobStore.addJob({
    ...form.value,
    employerId: authStore.user?.id,
    requirements: form.value.requirements.filter(r => r.trim()),
  })
  if (!jobStore.error) {
    navigateTo('/employer/dashboard')
  }
}
</script>

<style scoped>
.add-job-page {
  min-height: 100vh;
  padding: 40px 20px;
  background-color: #f8faff;
}

.container {
  max-width: 700px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.page-header h1 {
  font-size: 1.8rem;
  font-weight: 700;
}

.btn-back {
  background: none;
  border: 1px solid #ddd;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.btn-back:hover {
  background-color: #2563eb;
  color: white;
  border-color: #2563eb;
}

.error-box {
  background-color: #fff0f0;
  border: 1px solid #ffcccc;
  color: #cc0000;
  padding: 12px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.job-form {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.06);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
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
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
  box-sizing: border-box;
  font-family: inherit;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  border-color: #2563eb;
}

.requirement-row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.requirement-row input {
  flex: 1;
}

.btn-remove {
  background-color: #fee2e2;
  color: #991b1b;
  border: none;
  border-radius: 8px;
  padding: 0 12px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-add-req {
  background: none;
  border: 1px dashed #2563eb;
  color: #2563eb;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  width: 100%;
  margin-top: 5px;
}

.tags-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
}

.tags-input input {
  border: none !important;
  padding: 4px 8px !important;
  outline: none;
  flex: 1;
  min-width: 120px;
}

.tag {
  background-color: #eff6ff;
  color: #2563eb;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 5px;
}

.tag button {
  background: none;
  border: none;
  color: #2563eb;
  cursor: pointer;
  font-size: 0.8rem;
  padding: 0;
}

.btn-submit {
  width: 100%;
  padding: 14px;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-submit:hover {
  background-color: #1d4ed8;
}

.btn-submit:disabled {
  background-color: #93c5fd;
  cursor: not-allowed;
}
</style>