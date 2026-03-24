<script setup lang="ts">
import { useExams } from '@/composables/useExams'
import { useStudents } from '@/composables/useStudents'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import AppForm from '@/components/AppForm.vue';
import ExamForm from '@/components/ExamForm.vue'

const { exams, loading, status, message, handleSubmit, handleEdit, handleDelete, expandedRows } = useExams()
const { students } = useStudents()

const fields = [
  { key: 'subject', label: 'Subject', disabledOnEdit: true },
  { key: 'mark', label: 'Mark', type: 'number' },
]

</script>

<template>
  <div>
    <h1>Exams Page</h1>
  </div>

  <div style="padding: 20px;">
    <p>Status: {{ status }}</p>
    <p>Message: {{ message }}</p>
    <div v-if="loading">Loading...</div>
    <div style="margin-bottom: 20px;">
      <ExamForm
        :students="(students as any)?.data ?? []"
        :loading="loading"
        :on-submit="handleSubmit"
      />
    </div>
    <!-- <pre v-else>{{ exams }}</pre> -->
     <DataTable 
      :value="(exams as any).data ?? []"
      :loading="loading" 
      v-model:expandedRows="expandedRows"
      striped-rows 
      show-gridlines
      >
      <template #empty>
        No data found
      </template>
      <!-- <Column field="id" header="ID" /> -->
      <Column header="No">
        <template #body="{ index }">
          {{ index + 1 }}
        </template>
      </Column>
      <Column header="Student">
        <template #body="{ data }">
          {{ data.student.first_name }} {{ data.student.last_name }}
        </template>
      </Column>
      <Column header="Course">
        <template #body="{ data }">
          {{ data.course.course_code }} - {{ data.course.course_name }}
        </template>
      </Column>
      <Column field="subject" header="Subject" />
      <Column field="mark" header="Mark" />
      <Column header="Action" >
        <template #body="{ data }">
          <div style="display: flex; gap: 8px;">
            <Button label="Edit" @click="handleEdit(data)" />
            <Button label="Delete" severity="danger" @click="handleDelete(data.id)" />
          </div>
        </template>
      </Column>

      <template #expansion="{ data }">
        <AppForm
          :fields="fields"
          :data="data"
          :loading="loading"
          title="Edit Exam"
          @submit="handleSubmit"
          @close="expandedRows = []"
        />
      </template>
    </DataTable>
  </div>
</template>