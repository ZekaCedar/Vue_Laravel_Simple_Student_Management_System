<script setup lang="ts">
import { useCourses } from '@/composables/useCourses'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import AppForm from '@/components/AppForm.vue';

const { courses, loading, status, message, handleSubmit, handleEdit, handleDelete, expandedRows } = useCourses()

const fields = [
  { key: 'course_name', label: 'Course Name' },
  { key: 'course_code', label: 'Course Code' },
]

</script>

<template>
  <div>
    <h1>Courses Page</h1>
  </div>

  <div style="padding: 20px;">
    <p>Status: {{ status }}</p>
    <p>Message: {{ message }}</p>
    <div v-if="loading">Loading...</div>
    <div style="margin-bottom: 20px;">
      <AppForm
      :fields="fields"
      :loading="loading"
      title="Add New Course"
      @submit="handleSubmit"
    />
    </div>
    <!-- <pre v-else>{{ courses }}</pre> -->
     <DataTable 
      :value="(courses as any).data ?? []" 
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
      <Column field="course_name" header="Course Name" />
      <Column field="course_code" header="Course Code" />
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
          title="Edit Course"
          @submit="handleSubmit"
          @close="expandedRows = []"
        />
      </template>
    </DataTable>
  </div>
</template>