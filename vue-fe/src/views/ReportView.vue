<script setup lang="ts">
import { useReports } from '@/composables/useReports'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Button from 'primevue/button'
import { computed } from 'vue'

const { avgMarkPerStudent, avgMarkPerSubject, loading, exportCsv, status, message } = useReports()

const avgMarkPerSubjectArray = computed(() =>
  Object.values(avgMarkPerSubject.value) // assuming avgMarkPerSubject is a ref
);

console.log('avgMarkPerSubjectArray',avgMarkPerSubjectArray)

</script>

<template>
  <div>
    <h1>Reports Page</h1>
  </div>

  <div style="padding: 20px;">
    <p>Status: {{ status }}</p>
    <p>Message: {{ message }}</p>
    <div v-if="loading">Loading...</div>

    <!-- <pre v-else>{{ courses }}</pre> -->
     <div style="margin-bottom: 20px;">
      <h2>Average Mark Per Student</h2>
      <Button label="Export CSV" icon="pi pi-download" @click="exportCsv('rpt001')" style="margin-bottom: 10px;" />
      <DataTable :value="avgMarkPerStudent" :loading="loading" striped-rows show-gridlines>
        <template #empty>
          No data found
        </template>
        <Column header="No">
          <template #body="{ index }">{{ index + 1 }}</template>
        </Column>
        <Column field="student_name" header="Student" />
        <Column field="avg_mark" header="Average Mark" />
      </DataTable>
    </div>


    <div style="margin-bottom: 20px;">
      <h2>Average Mark Per Subject</h2>
      <Button label="Export CSV" icon="pi pi-download" @click="exportCsv('rpt002')" style="margin-bottom: 10px;" />
      <DataTable :value="avgMarkPerSubjectArray" :loading="loading" striped-rows show-gridlines>
        <template #empty>
          No data found
        </template>
        <Column header="No">
          <template #body="slotProps">
            {{ slotProps.index + 1 }}
          </template>
        </Column>
        <Column field="subject" header="Subject" />
        <Column field="avg_mark" header="Average Mark" />
      </DataTable>
    </div>
  </div>
</template>