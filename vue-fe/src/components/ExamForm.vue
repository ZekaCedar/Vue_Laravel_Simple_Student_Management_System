<script setup lang="ts">
import { ref, computed } from 'vue'
import Select from 'primevue/select'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Panel from 'primevue/panel'
import Button from 'primevue/button'

const props = defineProps<{
  students: any[]
  loading?: boolean
  onSubmit: (form: Record<string, any>, id: number | null) => void
}>()

const subjectOptions = [
  { label: 'Mathematics', value: 'Mathematics' },
  { label: 'English', value: 'English' },
  { label: 'Programming', value: 'Programming' },
  { label: 'Science', value: 'Science' },
  { label: 'History', value: 'History' },
  { label: 'Physics', value: 'Physics' },
]

// only students with course_id
const studentOptions = computed(() =>
  props.students
    .filter((s) => s.course_id)
    .map((s) => ({ label: `${s.first_name} ${s.last_name}`, value: s }))
)

const selectedStudent = ref<any>(null)

const form = ref({
  student_id: null as number | null,
  course_id: null as number | null,
  course_name: '',
  subject: null as string | null,
  mark: null as number | null,
})

function onStudentSelect(student: any) {
  form.value.student_id = student.id
  form.value.course_id = student.course_id
  form.value.course_name = student.course
    ? `${student.course.course_code} - ${student.course.course_name}`
    : ''
}

function handleSubmit() {
  props.onSubmit({
    student_id: form.value.student_id,
    course_id: form.value.course_id,
    subject: form.value.subject,
    mark: form.value.mark,
  }, null)

  selectedStudent.value = null

  form.value = {
    student_id: null,
    course_id: null,
    course_name: '',
    subject: null,
    mark: null,
  }
}
</script>

<template>
  <Panel header="Add New Exam" toggleable :collapsed="true">
    <div style="display: flex; flex-direction: column; gap: 12px; max-width: 400px;">

      <div>
        <label style="display: block; margin-bottom: 4px;">Student</label>
        <!-- v-model="form.student_id" -->
        <Select
          v-model="selectedStudent"
          :options="studentOptions"
          option-label="label"
          option-value="value"
          placeholder="Select Student"
          style="width: 100%;"
          @change="(e) => onStudentSelect(e.value)"
        />
      </div>

      <div>
        <label style="display: block; margin-bottom: 4px;">Course</label>
        <InputText
          :value="form.course_name"
          disabled
          placeholder="Auto filled from student"
          style="width: 100%;"
        />
      </div>

      <div>
        <label style="display: block; margin-bottom: 4px;">Subject</label>
        <Select
          v-model="form.subject"
          :options="subjectOptions"
          option-label="label"
          option-value="value"
          placeholder="Select Subject"
          style="width: 100%;"
        />
      </div>

      <div>
        <label style="display: block; margin-bottom: 4px;">Mark</label>
        <InputNumber
          v-model="form.mark"
          :min="0"
          :max="999.99"
          :max-fraction-digits="2"
          style="width: 100%;"
        />
      </div>

      <Button label="Add Exam" :loading="loading" @click="handleSubmit" />

    </div>
  </Panel>
</template>