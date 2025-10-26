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


<style scoped>
@reference "tailwindcss";

.btn {
  @apply px-4 py-2 rounded-md text-sm font-medium cursor-pointer;

  &.outlined {
    @apply border border-gray-300 text-gray-700 hover:bg-gray-50;
  }

  &.filled {
    @apply bg-[var(--color-pink-600)] text-white hover:bg-[var(--color-pink-700)];
  }

  &.disabled {
    @apply opacity-50 cursor-not-allowed;
  }

  &.loading {
    @apply cursor-not-allowed;
  }

  &.loading:after {
    content: '';
    @apply absolute inset-0 bg-gray-200 rounded-md;
    animation: pulse 1.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0% {
      scale: 100;
    }
    50% {
      scale: 110;
    }
    100% {
      scale: 100;
    }
  }
}
</style>
