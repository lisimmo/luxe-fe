<template>
  <button class="btn" :class="{ 'loading': loading }" :disabled="disabled" @click="onClick">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">

defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['click']);

const onClick = (event: Event) => {
  emit('click', event);
};

</script>


<style scoped lang="scss">
.btn {
  @apply relative px-4 py-2 rounded-md text-sm font-medium cursor-pointer;

  &.outlined {
    @apply border border-gray-300 text-gray-700 hover:bg-gray-50;
  }

  &.filled {
    @apply bg-pink-600 text-white hover:bg-pink-700;
  }

  &.disabled {
    @apply opacity-50 cursor-not-allowed;
  }

  &.loading {
    @apply cursor-not-allowed opacity-50;
  }
}
</style>
