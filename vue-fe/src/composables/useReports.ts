import { ref } from 'vue'
import { reportService } from '@/services/reportService'
import type { AvgMarkPerStudent, AvgMarkPerSubject } from '@/services/reportService'

export function useReports() {
  const avgMarkPerStudent = ref<AvgMarkPerStudent[]>([])
  const avgMarkPerSubject = ref<AvgMarkPerSubject[]>([])
  const loading = ref(false)
  const status = ref<string | null>(null)
  const message = ref<string | null>(null)

  async function fetchReports() {
    loading.value = true
    try {
      const [studentRes, subjectRes] = await Promise.all([
        reportService.avgMarkPerStudent(),
        reportService.avgMarkPerSubject(),
      ])
      status.value = studentRes.status
      message.value = studentRes.message
      avgMarkPerStudent.value = studentRes.data ?? []
      avgMarkPerSubject.value = subjectRes.data ?? []
    } catch (e: any) {
      status.value = 'error'
      message.value = e.response?.data?.message ?? 'Something went wrong'
    } finally {
      loading.value = false
    }
  }

  function exportCsv(reportType: string) {
    window.open(`${import.meta.env.VITE_API_URL}/reports/${reportType}/exportcsv`)
  }

  fetchReports()

  return {
    avgMarkPerStudent,
    avgMarkPerSubject,
    loading,
    status,
    message,
    fetchReports,
    exportCsv
  }
}