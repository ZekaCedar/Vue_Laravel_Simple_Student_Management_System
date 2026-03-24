import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
    // baseURL: "http://127.0.0.1:8000/api/v1"
})

interface LaravelResponse<T> {
  status: string
  message: string
  data: T | null
}

export interface AvgMarkPerStudent {
  student_id: number
  student_name: string
  avg_mark: number
}

export interface AvgMarkPerSubject {
  subject: string
  avg_mark: number
}

export const reportService = {

  async avgMarkPerStudent(): Promise<LaravelResponse<AvgMarkPerStudent[]>> {
    const res = await api.get<LaravelResponse<AvgMarkPerStudent[]>>('/reports/studentavgmark')
    return res.data
  },

  async avgMarkPerSubject(): Promise<LaravelResponse<AvgMarkPerSubject[]>> {
    const res = await api.get<LaravelResponse<AvgMarkPerSubject[]>>('/reports/subjectavgmark')
    return res.data
  },

  async exportCsv(reportType: string): Promise<void> {
    window.open(`${import.meta.env.VITE_API_URL}/reports/${reportType}/exportcsv`)
  }

}
