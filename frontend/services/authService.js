// Fake Users Data
const fakeUsers = [
  {
    id: 1,
    name: 'Saad Ahmed',
    email: 'saad@gmail.com',
    password: 'Test1234!',
    role: 'jobseeker',
  },
  {
    id: 2,
    name: 'Ali Raza',
    email: 'ali@gmail.com',
    password: 'Test1234!',
    role: 'employer',
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@gmail.com',
    password: 'Test1234!',
    role: 'admin',
  },
]

const authService = {

  // Register
  register(userData) {
    const existingUser = fakeUsers.find(u => u.email === userData.email)
    if (existingUser) {
      throw new Error('Email already exists!')
    }
    const newUser = {
      id: fakeUsers.length + 1,
      name: userData.name,
      email: userData.email,
      password: userData.password,
      role: userData.role || 'jobseeker',
    }
    fakeUsers.push(newUser)
    return { message: 'Account created successfully!' }
  },

  // Login
  login(credentials) {
    const user = fakeUsers.find(
      u => u.email === credentials.email &&
           u.password === credentials.password
    )
    if (!user) {
      throw new Error('Invalid email or password!')
    }
    // Fake token banao
    const token = `fake-token-${user.id}-${Date.now()}`
      // Browser check karo pehle
    if (process.client) {
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    }

    return { token, user }
  },

  logout() {
    if (process.client) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  },

  getCurrentUser() {
    if (process.client) {
      const user = localStorage.getItem('user')
      return user ? JSON.parse(user) : null
    }
    return null
  },

  isAuthenticated() {
    if (process.client) {
      return !!localStorage.getItem('token')
    }
    return false
  },

}

export default authService