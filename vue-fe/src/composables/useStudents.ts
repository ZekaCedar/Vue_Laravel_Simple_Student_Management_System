import { studentService } from "@/services/studentService"
import type { Student } from "@/services/studentService"
import { ref } from "vue"


export function useStudents() {
  const students = ref<Student[]>([])
  const loading = ref(false)
  const status = ref<string | null>(null)
  const message = ref<string | null>(null)
  const expandedRows = ref<Student[]>([])

  async function fetchStudents() {
    loading.value = true
    try {
      const res = await studentService.getAll()
      console.log('res:', res) 
      status.value = res.status
      message.value = res.message
      students.value = res.data ?? []
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function createStudent(data: Omit<Student, 'id'>) {
    loading.value = true
    try {
      console.log("data to insert new:",data)
      const res = await studentService.create(data)
      status.value = res.status
      message.value = res.message
      await fetchStudents()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function updateStudent(id: number, data: Partial<Omit<Student, 'id'>>) {
    loading.value = true
    try {
      console.log("student id to insert update:",id)  
      console.log("data to insert update:",data)
      const res = await studentService.update(id, data)
      status.value = res.status
      message.value = res.message
      await fetchStudents()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function deleteStudent(id: number) {
    loading.value = true
    try {
      console.log("data to delete student id:",id)
      const res = await studentService.delete(id)
      status.value = res.status
      message.value = res.message
      await fetchStudents()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function enroll(studentId: number, courseId: number) {
    loading.value = true
    try {
      console.log("student to enroll course:",studentId , courseId)
      const res = await studentService.enroll(studentId, courseId)
      status.value = res.status
      message.value = res.message
      await fetchStudents()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function unenroll(studentId: number) {
    loading.value = true
    try {
      console.log("student to unenroll course:",studentId)
      const res = await studentService.unenroll(studentId)
      status.value = res.status
      message.value = res.message
      await fetchStudents()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  // handleSubmit AFTER createStudent and updateStudent
  async function handleSubmit(form: Record<string, any>, id: number | null) {
  if (id) {
    await updateStudent(id, form as Partial<Omit<Student, 'id'>>)
  } else {
    await createStudent(form as Omit<Student, 'id'>)
  }
}
  
  async function handleDelete(id:number){
    await deleteStudent(id)
  }

  function handleEdit(student: Student) {
    console.log("student data to edit on click",student)
    expandedRows.value = [student] 
  }

  
  fetchStudents()

  return{
    students,
    loading,
    status,
    message,
    handleSubmit,
    handleEdit,
    handleDelete,
    expandedRows,
    enroll,
    unenroll
  }

}