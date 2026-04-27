// Fake Jobs Data
const fakeJobs = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'Google',
    location: 'Remote',
    salary: '$3000 - $5000/month',
    type: 'fulltime',
    experience: '2-3 years',
    description: 'We are looking for a skilled Frontend Developer to join our team. You will be responsible for building and maintaining web applications.',
    requirements: [
      'Strong knowledge of Vue.js or React',
      'Experience with REST APIs',
      'Good understanding of HTML, CSS, JavaScript',
      'Experience with Git',
    ],
    tags: ['Vue.js', 'JavaScript', 'CSS'],
    postedDate: '2 days ago',
    employerId: 2,
    status: 'active',
  },
  {
    id: 2,
    title: 'Backend Developer',
    company: 'Facebook',
    location: 'New York, USA',
    salary: '$4000 - $6000/month',
    type: 'fulltime',
    experience: '3-5 years',
    description: 'Looking for an experienced Backend Developer to build scalable APIs and services.',
    requirements: [
      'Strong knowledge of Django or Node.js',
      'Experience with PostgreSQL',
      'Knowledge of REST APIs',
      'Experience with Docker',
    ],
    tags: ['Django', 'Python', 'PostgreSQL'],
    postedDate: '1 week ago',
    employerId: 2,
    status: 'active',
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Apple',
    location: 'California, USA',
    salary: '$3500 - $5500/month',
    type: 'fulltime',
    experience: '2-4 years',
    description: 'We need a creative UI/UX Designer to create beautiful and intuitive user interfaces.',
    requirements: [
      'Experience with Figma',
      'Strong portfolio',
      'Knowledge of design principles',
      'Experience with user research',
    ],
    tags: ['Figma', 'UI/UX', 'Design'],
    postedDate: '3 days ago',
    employerId: 2,
    status: 'active',
  },
  {
    id: 4,
    title: 'Mobile Developer',
    company: 'Microsoft',
    location: 'Remote',
    salary: '$3000 - $4500/month',
    type: 'remote',
    experience: '1-3 years',
    description: 'Join our mobile team to build amazing iOS and Android applications.',
    requirements: [
      'Experience with React Native or Flutter',
      'Knowledge of mobile UI patterns',
      'Experience with REST APIs',
    ],
    tags: ['React Native', 'Flutter', 'Mobile'],
    postedDate: '5 days ago',
    employerId: 2,
    status: 'active',
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'Amazon',
    location: 'Seattle, USA',
    salary: '$5000 - $8000/month',
    type: 'fulltime',
    experience: '4-6 years',
    description: 'Looking for a DevOps Engineer to manage our cloud infrastructure.',
    requirements: [
      'Experience with AWS',
      'Knowledge of Docker and Kubernetes',
      'Experience with CI/CD pipelines',
    ],
    tags: ['AWS', 'Docker', 'Kubernetes'],
    postedDate: '1 day ago',
    employerId: 2,
    status: 'active',
  },
  {
    id: 6,
    title: 'Data Scientist',
    company: 'Netflix',
    location: 'Remote',
    salary: '$4500 - $7000/month',
    type: 'remote',
    experience: '3-5 years',
    description: 'Join our data team to analyze and build ML models.',
    requirements: [
      'Experience with Python',
      'Knowledge of Machine Learning',
      'Experience with TensorFlow or PyTorch',
    ],
    tags: ['Python', 'ML', 'TensorFlow'],
    postedDate: '4 days ago',
    employerId: 2,
    status: 'active',
  },
]

// localStorage se applications lo
const getApplications = () => {
  if (process.client) {
    const apps = localStorage.getItem('applications')
    return apps ? JSON.parse(apps) : []
  }
  return []
}

// localStorage mein applications save karo
const saveApplications = (apps) => {
  if (process.client) {
    localStorage.setItem('applications', JSON.stringify(apps))
  }
}

const jobService = {

  // Sari Jobs Lo
  getJobs(params = {}) {
    let jobs = [...fakeJobs]

    // Search
    if (params.search) {
      jobs = jobs.filter(job =>
        job.title.toLowerCase().includes(params.search.toLowerCase()) ||
        job.company.toLowerCase().includes(params.search.toLowerCase())
      )
    }

    // Filter by Type
    if (params.type) {
      jobs = jobs.filter(job => job.type === params.type)
    }

    // Filter by Location
    if (params.location) {
      jobs = jobs.filter(job =>
        job.location.toLowerCase().includes(params.location.toLowerCase())
      )
    }

    return jobs
  },

  // Ek Job Lo
  getJobById(id) {
    const job = fakeJobs.find(j => j.id === parseInt(id))
    if (!job) throw new Error('Job not found!')
    return job
  },

  // Job Add Karo — Employer
  addJob(jobData) {
    const newJob = {
      id: fakeJobs.length + 1,
      ...jobData,
      postedDate: 'Just now',
      status: 'active',
    }
    fakeJobs.push(newJob)
    return newJob
  },

  // Job Delete Karo — Employer
  deleteJob(id) {
    const index = fakeJobs.findIndex(j => j.id === parseInt(id))
    if (index === -1) throw new Error('Job not found!')
    fakeJobs.splice(index, 1)
    return { message: 'Job deleted successfully!' }
  },

  // Job Apply Karo — JobSeeker
  applyJob(jobId, userId) {
    const applications = getApplications()
    const existing = applications.find(
      a => a.jobId === jobId && a.userId === userId
    )
    if (existing) throw new Error('Already applied!')

    const application = {
      id: applications.length + 1,
      jobId,
      userId,
      status: 'pending',
      appliedDate: 'Just now',
    }
    applications.push(application)
    saveApplications(applications)
    return application
  },

  // Apni Applications Lo — JobSeeker
  getMyApplications(userId) {
    const applications = getApplications()
    return applications
      .filter(a => a.userId === userId)
      .map(a => ({
        ...a,
        job: fakeJobs.find(j => j.id === a.jobId),
      }))
  },

  // Employer Ki Jobs Ki Applications
  getJobApplications(employerId) {
    const applications = getApplications()
    const employerJobs = fakeJobs
      .filter(j => j.employerId === employerId)
      .map(j => j.id)

    return applications
      .filter(a => employerJobs.includes(a.jobId))
      .map(a => ({
        ...a,
        job: fakeJobs.find(j => j.id === a.jobId),
      }))
  },

  // Application Status Update — Employer
  updateApplicationStatus(applicationId, status) {
    const applications = getApplications()
    const application = applications.find(
      a => a.id === applicationId
    )
    if (!application) throw new Error('Application not found!')
    application.status = status
    saveApplications(applications)
    return application
  },

}

export default jobService