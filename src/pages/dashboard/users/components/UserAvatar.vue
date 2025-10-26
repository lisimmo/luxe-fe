<script setup lang="ts">
defineProps({
  initial: {
    type: String,
    required: true
  }
})
</script>

<template>
  <div class="flex-shrink-0 h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center">
    <span class="text-pink-600 font-medium">{{ initial }}</span>
  </div>
</template>

<style scoped>

</style>
