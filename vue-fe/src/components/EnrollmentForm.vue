<!-- src/components/EnrollmentForm.vue -->
<script setup lang="ts">
import { ref } from 'vue'
import Button from 'primevue/button'

const props = defineProps<{
  studentId: number
  hasCourse: boolean
  currentCourse?: string
  courseOptions: { label: string; value: number }[]
  loading?: boolean
}>()

const emit = defineEmits<{
  (e: 'enroll', courseId: number): void
  (e: 'unenroll'): void
}>()

const selectedCourseId = ref<number | null>(null)
</script>

<template>
  <div>
    <h3>Course Enrollment</h3>
    <!-- Already enrolled -->
    <div v-if="hasCourse" style="display: flex; gap: 8px; align-items: center;">
      <span>{{ currentCourse }}</span>
      <Button
        label="Unenroll"
        severity="warning"
        @click="emit('unenroll')"
      />
    </div>

    <!-- Not enrolled -->
    <div v-else style="display: flex; gap: 8px; align-items: center;">
      <Select
        v-model="selectedCourseId"
        :options="courseOptions"
        option-label="label"
        option-value="value"
        placeholder="Select Course"
        style="width: 300px;"
      />
      <Button
        label="Enroll"
        severity="info"
        :disabled="!selectedCourseId"
        @click="emit('enroll', selectedCourseId!)"
      />
    </div>
  </div>
</template>