import { defineStore } from 'pinia'
import axios from 'axios'

export const useReminderStore = defineStore('reminder', {
  state: () => ({
    reminders: [],
    loading: false,
    error: null
  }),
  
  actions: {
    // 获取提醒列表
    async fetchReminders(babyId) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`http://localhost:5000/api/reminders/baby/${babyId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.reminders = response.data
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch reminders'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 创建提醒
    async createReminder(reminderData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/reminders', reminderData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.reminders.push(response.data)
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to create reminder'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 更新提醒
    async updateReminder(id, reminderData) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        const response = await axios.put(`http://localhost:5000/api/reminders/${id}`, reminderData, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        const index = this.reminders.findIndex(r => r.id === id)
        if (index !== -1) {
          this.reminders[index] = response.data
        }
        return response.data
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to update reminder'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    // 删除提醒
    async deleteReminder(id) {
      this.loading = true
      this.error = null
      try {
        const token = localStorage.getItem('token')
        await axios.delete(`http://localhost:5000/api/reminders/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })
        this.reminders = this.reminders.filter(r => r.id !== id)
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to delete reminder'
        throw error
      } finally {
        this.loading = false
      }
    }
  }
})