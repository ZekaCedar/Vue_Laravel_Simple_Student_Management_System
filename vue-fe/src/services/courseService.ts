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

export interface Course {
  id: number
  course_name: string
  course_code: string
}

export const courseService = {

   async getAll(): Promise<LaravelResponse<Course[]>> {
    const res = await api.get<LaravelResponse<Course[]>>('/courses')
    return res.data
  },

  async create(data: Omit<Course, 'id'>): Promise<LaravelResponse<Course>> {
    const res = await api.post<LaravelResponse<Course>>('/courses', data)
    return res.data
  },

  async update(id: number, data: Partial<Omit<Course, 'id'>>): Promise<LaravelResponse<Course>> {
    const res = await api.put<LaravelResponse<Course>>(`/courses/${id}`, data)
    return res.data
  },

  async delete(id: number): Promise<LaravelResponse<null>> {
    const res = await api.delete<LaravelResponse<null>>(`/courses/${id}`)
    return res.data
  },

  async getById(id: number): Promise<LaravelResponse<Course>> {
    const res = await api.get<LaravelResponse<Course>>(`/courses/${id}`)
    return res.data
  },

}
