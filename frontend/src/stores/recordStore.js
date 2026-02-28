import { defineStore } from 'pinia'
import axios from 'axios'

export const useRecordStore = defineStore('record', {
  state: () => ({
    feedings: [],
    excretions: [],
    massages: [],
    cleanings: [],
    sleeps: [],
    healths: [],
    loading: false,
    error: null
  }),
  
  actions: {
    // 喂养记录
    async fetchFeedings(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/feedings/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.feedings = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch feedings'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createFeeding(feedingData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/feedings', feedingData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.feedings.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create feeding'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 排泄记录
    async fetchExcretions(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/excretions/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.excretions = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch excretions'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createExcretion(excretionData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/excretions', excretionData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.excretions.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create excretion'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 抚触记录
    async fetchMassages(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/massages/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.massages = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch massages'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createMassage(massageData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/massages', massageData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.massages.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create massage'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 清洁记录
    async fetchCleanings(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/cleanings/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.cleanings = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch cleanings'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createCleaning(cleaningData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/cleanings', cleaningData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.cleanings.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create cleaning'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 睡眠记录
    async fetchSleeps(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/sleeps/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.sleeps = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch sleeps'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createSleep(sleepData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/sleeps', sleepData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.sleeps.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create sleep'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 健康记录
    async fetchHealths(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/healths/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.healths = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch healths'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createHealth(healthData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/healths', healthData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.healths.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create health'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})