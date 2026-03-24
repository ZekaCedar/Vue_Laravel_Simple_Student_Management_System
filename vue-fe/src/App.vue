<script setup lang="ts">
import Menubar from 'primevue/menubar'
import { useRouter } from 'vue-router'

const router = useRouter()

const items = [
  { label: 'Students', command: () => router.push('/students') },
  { label: 'Courses', command: () => router.push('/courses') },
  { label: 'Exams', command: () => router.push('/exams') },
  { label: 'Report', command: () => router.push('/report') },
]
</script>

<template>
  <Menubar :model="items" />
  <!-- <nav>
    <RouterLink to="/students">Students</RouterLink>
    <RouterLink to="/courses">Courses</RouterLink>
    <RouterLink to="/exams">Exams</RouterLink>
    <RouterLink to="/report">Report</RouterLink>
  </nav> -->

  <RouterView />
</template>

<style scoped></style>
