import { courseService } from "@/services/courseService"
import type { Course } from "@/services/courseService"
import { ref } from "vue"


export function useCourses() {
  const courses = ref<Course[]>([])
  const loading = ref(false)
  const status = ref<string | null>(null)
  const message = ref<string | null>(null)
  const expandedRows = ref<Course[]>([])

  async function fetchCourses() {
    loading.value = true
    try {
      const res = await courseService.getAll()
      console.log('res:', res) 
      status.value = res.status
      message.value = res.message
      courses.value = res.data ?? []
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function createCourse(data: Omit<Course, 'id'>) {
    loading.value = true
    try {
      console.log("data to insert new:",data)
      const res = await courseService.create(data)
      status.value = res.status
      message.value = res.message
      await fetchCourses()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function updateCourse(id: number, data: Partial<Omit<Course, 'id'>>) {
    loading.value = true
    try {
      console.log("course id to insert update:",id)  
      console.log("data to insert update:",data)
      const res = await courseService.update(id, data)
      status.value = res.status
      message.value = res.message
      await fetchCourses()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function deleteCourse(id: number) {
    loading.value = true
    try {
      console.log("data to delete course id:",id)
      const res = await courseService.delete(id)
      status.value = res.status
      message.value = res.message
      await fetchCourses()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  // handleSubmit AFTER createCourse and updateCourse
  async function handleSubmit(form: Record<string, any>, id: number | null) {
  if (id) {
    await updateCourse(id, form as Partial<Omit<Course, 'id'>>)
  } else {
    await createCourse(form as Omit<Course, 'id'>)
  }
}
  
  async function handleDelete(id:number){
    await deleteCourse(id)
  }

  function handleEdit(course: Course) {
    console.log("course data to edit on click",course)
    expandedRows.value = [course] 
  }

  
  fetchCourses()

  return{
    courses,
    loading,
    status,
    message,
    handleSubmit,
    handleEdit,
    handleDelete,
    expandedRows
  }

}