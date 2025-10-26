<template>
  <div class="flex gap-2 cursor-pointer" @click="emit('update:checked', !checked)">
    <blank-icon  v-if="!checked"/>
    <checked-icon v-if="checked"/>
    <div class="flex flex-col gap-2">
      <div>{{ title }}</div>
      <div v-if="subtitle" class="text-sm text-gray-500"> {{ subtitle }}</div>
    </div>
  </div>
</template>

<script setup lang="ts">
// @ts-ignore
import BlankIcon from "vue-material-design-icons/CheckboxBlank.vue";
// @ts-ignore
import CheckedIcon from "vue-material-design-icons/CheckboxMarked.vue";

defineProps<{
  checked: boolean;
  title: string;
  subtitle?: string;
}>();
const emit = defineEmits(['update:checked']);
</script>



<style scoped lang="scss">

</style>
