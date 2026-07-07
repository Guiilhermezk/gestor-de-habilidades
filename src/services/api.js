import axios from 'axios'

const api = axios.create({
  baseURL: 'https://6738a9b34eb22e24fca89864.mockapi.io/api',
})

export function normalizeSkill(skill) {
  return {
    ...skill,
    status: skill.status === true || skill.status === 'true',
  }
}

export default api
