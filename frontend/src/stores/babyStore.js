import { defineStore } from 'pinia'
import axios from 'axios'

export const useBabyStore = defineStore('baby', {
  state: () => ({
    babies: [],
    currentBaby: null,
    loading: false,
    error: null
  }),
  
  getters: {
    currentBabyId: (state) => state.currentBaby?._id,
    hasBabies: (state) => state.babies.length > 0
  },
  
  actions: {
    async fetchBabies() {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get('http://localhost:5000/api/babies', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.babies = response.data
        // 如果没有当前宝宝，设置第一个宝宝为当前宝宝
        if (!this.currentBaby && this.babies.length > 0) {
          this.currentBaby = this.babies[0]
          localStorage.setItem('currentBaby', JSON.stringify(this.babies[0]))
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch babies'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async createBaby(babyData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/babies', babyData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.babies.push(response.data)
        this.currentBaby = response.data
        localStorage.setItem('currentBaby', JSON.stringify(response.data))
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create baby'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async updateBaby(babyId, babyData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.put(`http://localhost:5000/api/babies/${babyId}`, babyData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        const index = this.babies.findIndex(baby => baby._id === babyId)
        if (index !== -1) {
          this.babies[index] = response.data
          if (this.currentBaby?._id === babyId) {
            this.currentBaby = response.data
            localStorage.setItem('currentBaby', JSON.stringify(response.data))
          }
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update baby'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async deleteBaby(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        await axios.delete(`http://localhost:5000/api/babies/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.babies = this.babies.filter(baby => baby._id !== babyId)
        if (this.currentBaby?._id === babyId) {
          this.currentBaby = this.babies.length > 0 ? this.babies[0] : null
          if (this.currentBaby) {
            localStorage.setItem('currentBaby', JSON.stringify(this.currentBaby))
          } else {
            localStorage.removeItem('currentBaby')
          }
        }
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete baby'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    setCurrentBaby(baby) {
      this.currentBaby = baby
      localStorage.setItem('currentBaby', JSON.stringify(baby))
    },
    
    loadCurrentBaby() {
      const babyStr = localStorage.getItem('currentBaby')
      if (babyStr) {
        this.currentBaby = JSON.parse(babyStr)
      }
    }
  }
})