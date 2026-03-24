<script setup lang="ts">
import { reactive, computed } from 'vue'
import Panel from 'primevue/panel'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

const props = defineProps<{
  fields: {
    key: string
    label: string
    placeholder?: string
    type?: string
    disabledOnEdit?: boolean;
  }[]
  data?: Record<string, any>
  loading?: boolean
  title?: string
}>()

const emit = defineEmits<{
  (e: 'submit', form: Record<string, any>, id: number | null): void
  (e: 'close'): void
}>()

const isEdit = computed(() => !!props.data)

const form = reactive<Record<string, any>>(
  props.fields.reduce((acc, field) => {
    acc[field.key] = props.data?.[field.key] ?? ''
    return acc
  }, {} as Record<string, any>)
)

// function handleSubmit() {
//   emit('submit', form)
// }
function handleSubmit() {
  if (props.data?.id) {
    emit('submit', form, props.data.id) // pass id if editing
  } else {
    emit('submit', form, null) // null if creating
  }

  // reset form after add
    props.fields.forEach(field => {
      form[field.key] = ''
    })

}
</script>

<template>
  <Panel :header="title ?? 'Add New'" :toggleable="!isEdit" :collapsed="!isEdit">

    <template #header v-if="isEdit">
        <div style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
        <span>{{ title }}</span>
        <Button icon="pi pi-times" text rounded @click="emit('close')" />
        </div>
    </template>

    <div v-for="field in props.fields" :key="field.key" style="margin-bottom: 12px;">
      <label style="display: block; margin-bottom: 4px;">{{ field.label }}</label>

      <!-- number field -->
      <InputNumber
        v-if="field.type === 'number'"
        v-model="form[field.key]"
        :min="0"
        :max="999.99"
        :max-fraction-digits="2"
        style="width: 100%;"
      />

      <InputText
        v-else
        v-model="form[field.key]"
        :disabled="field.disabledOnEdit"
        :placeholder="field.placeholder ?? field.label"
        style="width: 100%;"
      />
    </div>

    <Button
      :loading="loading"
      :label="isEdit ? 'Update' : 'Add'"
      @click="handleSubmit"
      style="margin-top: 8px;"
    />
  </Panel>
</template>