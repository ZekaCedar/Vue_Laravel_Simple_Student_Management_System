import { examService } from "@/services/examsService"
import type { Exam } from "@/services/examsService"
import { ref } from "vue"


export function useExams() {
  const exams = ref<Exam[]>([])
  const loading = ref(false)
  const status = ref<string | null>(null)
  const message = ref<string | null>(null)
  const expandedRows = ref<Exam[]>([])

  async function fetchExams() {
    loading.value = true
    try {
      const res = await examService.getAll()
      console.log('res:', res) 
      status.value = res.status
      message.value = res.message
      exams.value = res.data ?? []
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function createExam(data: Omit<Exam, 'id'>) {
    loading.value = true
    try {
      console.log("data to insert new:",data)
      const res = await examService.create(data)
      status.value = res.status
      message.value = res.message
      await fetchExams()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function updateExam(id: number, data: Partial<Omit<Exam, 'id'>>) {
    loading.value = true
    try {
      console.log("exam id to insert update:",id)  
      console.log("data to insert update:",data)
      const res = await examService.update(id, data)
      status.value = res.status
      message.value = res.message
      await fetchExams()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  async function deleteExam(id: number) {
    loading.value = true
    try {
      console.log("data to delete exam id:",id)
      const res = await examService.delete(id)
      status.value = res.status
      message.value = res.message
      await fetchExams()
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  // handleSubmit AFTER createExam and updateExam
  async function handleSubmit(form: Record<string, any>, id: number | null) {
  if (id) {
    await updateExam(id, form as Partial<Omit<Exam, 'id'>>)
  } else {
    await createExam(form as Omit<Exam, 'id'>)
  }
}
  
  async function handleDelete(id:number){
    await deleteExam(id)
  }

  function handleEdit(exam: Exam) {
    console.log("exam data to edit on click",exam)
    expandedRows.value = [exam] 
  }

  
  fetchExams()

  return{
    exams,
    loading,
    status,
    message,
    handleSubmit,
    handleEdit,
    handleDelete,
    expandedRows
  }

}