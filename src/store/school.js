import { defineStore } from 'pinia'

export const useSchoolStore = defineStore('school', {
  state: () => ({
    selectedSchool: null,
  }),

  actions: {
    selectSchool(school) {
      this.selectedSchool = school
    },

    clearSelection() {
      this.selectedSchool = null
    },
  },

  getters: {
    getSelectedSchool: (state) => state.selectedSchool,
  },
})
