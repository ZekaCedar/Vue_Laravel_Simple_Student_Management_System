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

export interface Exam {
  id: number
  student_id: number
  course_id: number
  subject: string
  mark: string
}

export const examService = {

   async getAll(): Promise<LaravelResponse<Exam[]>> {
    const res = await api.get<LaravelResponse<Exam[]>>('/exams')
    return res.data
  },

  async create(data: Omit<Exam, 'id'>): Promise<LaravelResponse<Exam>> {
    const res = await api.post<LaravelResponse<Exam>>('/exams', data)
    return res.data
  },

  async update(id: number, data: Partial<Omit<Exam, 'id'>>): Promise<LaravelResponse<Exam>> {
    const res = await api.put<LaravelResponse<Exam>>(`/exams/${id}`, data)
    return res.data
  },

  async delete(id: number): Promise<LaravelResponse<null>> {
    const res = await api.delete<LaravelResponse<null>>(`/exams/${id}`)
    return res.data
  },

  async getById(id: number): Promise<LaravelResponse<Exam>> {
    const res = await api.get<LaravelResponse<Exam>>(`/exams/${id}`)
    return res.data
  },

}
