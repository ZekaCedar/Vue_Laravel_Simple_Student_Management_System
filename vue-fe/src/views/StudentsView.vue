<script setup lang="ts">
import { useStudents } from '@/composables/useStudents'
import { useCourses } from '@/composables/useCourses'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import AppForm from '@/components/AppForm.vue';
import EnrollmentForm from '@/components/EnrollmentForm.vue'
import { computed } from 'vue'

const { students, loading, status, message, handleSubmit, handleEdit, handleDelete, expandedRows, enroll, unenroll } = useStudents()
const { courses } = useCourses()

const courseOptions = computed(() =>
  (courses.value as any)?.data?.map((c: any) => ({
    label: `${c.course_code} - ${c.course_name}`,
    value: c.id
  })) ?? []
)

const fields = [
  { key: 'first_name', label: 'First Name' },
  { key: 'last_name', label: 'Last Name' },
  { key: 'email', label: 'Email' },
]

</script>

<template>
  <div>
    <h1>Students Page</h1>
  </div>

  <div style="padding: 20px;">
    <p>Status: {{ status }}</p>
    <p>Message: {{ message }}</p>
    <div v-if="loading">Loading...</div>
    <div style="margin-bottom: 20px;">
      <AppForm
      :fields="fields"
      :loading="loading"
      title="Add New Student"
      @submit="handleSubmit"
    />
    </div>
    <!-- <pre v-else>{{ students }}</pre> -->
     <DataTable 
      :value="(students as any).data ?? []"  
      :loading="loading" 
      v-model:expandedRows="expandedRows"
      striped-rows 
      show-gridlines>
      <!-- <Column field="id" header="ID" /> -->
       <template #empty>
        No data found
      </template>
      <Column header="No">
        <template #body="{ index }">
          {{ index + 1 }}
        </template>
      </Column>
      <Column field="first_name" header="First Name" />
      <Column field="last_name" header="Last Name" />
      <Column field="email" header="Email" />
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
          title="Edit Student"
          @submit="handleSubmit"
          @close="expandedRows = []"
        />

        <EnrollmentForm
          :student-id="data.id"
          :has-course="!!data.course_id"
          :current-course="courseOptions.find(c => c.value === data.course_id)?.label ?? ''"
          :course-options="courseOptions"
          @enroll="(courseId:number) => { enroll(data.id, courseId); expandedRows = [] }"
          @unenroll="() => { unenroll(data.id); expandedRows = [] }"
        />
      </template>
    </DataTable>
  </div>
</template>