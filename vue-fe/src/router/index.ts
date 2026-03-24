import { createRouter, createWebHistory } from 'vue-router'
import StudentsView from '@/views/StudentsView.vue'
import CoursesView from '@/views/CoursesView.vue'
import ExamsView from '@/views/ExamsView.vue'
import ReportView from '@/views/ReportView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/students', name: 'students', component: StudentsView },
    { path: '/courses', name: 'courses', component: CoursesView },
    { path: '/exams', name: 'exams', component: ExamsView },
    { path: '/report', name: 'report', component: ReportView },
    { path: '/', redirect: '/students' } 
  ],
})

export default router
