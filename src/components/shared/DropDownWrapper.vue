<template>
  <div
      v-show="isOpen"
      @click.away="isOpen = false"
      class="origin-top-right absolute right-0 mt-2 rounded-md shadow-lg py-1 bg-white"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby="user-menu"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">

import {ref, watch} from "vue";

interface Props {
  isOpen: boolean;
}

const props = defineProps<Props>();
const emit = defineEmits(['update:isOpen']);

const isOpen = ref(props.isOpen);

watch(() => props.isOpen, (newVal) => {
  isOpen.value = newVal;
});

watch(isOpen, (newVal) => {
  if (!newVal) {
    emit('update:isOpen', false);
  }
});

</script>



<style scoped>

</style>
