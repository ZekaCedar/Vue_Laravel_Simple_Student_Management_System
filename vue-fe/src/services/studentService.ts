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

export interface Student {
  id: number
  first_name: string
  last_name: string
  email: string
}

export const studentService = {

   async getAll(): Promise<LaravelResponse<Student[]>> {
    const res = await api.get<LaravelResponse<Student[]>>('/students')
    return res.data
  },

  async create(data: Omit<Student, 'id'>): Promise<LaravelResponse<Student>> {
    const res = await api.post<LaravelResponse<Student>>('/students', data)
    return res.data
  },

  async update(id: number, data: Partial<Omit<Student, 'id'>>): Promise<LaravelResponse<Student>> {
    const res = await api.put<LaravelResponse<Student>>(`/students/${id}`, data)
    return res.data
  },

  async delete(id: number): Promise<LaravelResponse<null>> {
    const res = await api.delete<LaravelResponse<null>>(`/students/${id}`)
    return res.data
  },

   async enroll(studentId: number, courseId: number): Promise<LaravelResponse<Student>> {
    console.log('enrolling studentservice:', studentId, courseId)
    const res = await api.post<LaravelResponse<Student>>(`/students/${studentId}/enroll`, { course_id: courseId })
    return res.data
  },

  async unenroll(studentId: number): Promise<LaravelResponse<null>> {
    const res = await api.delete<LaravelResponse<null>>(`/students/${studentId}/unenroll`)
    return res.data
  },

  async getById(id: number): Promise<LaravelResponse<Student>> {
    const res = await api.get<LaravelResponse<Student>>(`/students/${id}`)
    return res.data
  },


}
