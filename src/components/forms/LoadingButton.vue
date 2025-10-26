<template>
  <button :class="{ 'loading': loading }" :disabled="loading" @click="onClick">
    <span v-if="loading">Loading...</span>
    <div class="flex gap-1" v-else>
      <slot name="icon"/>
      {{ buttonText }}
    </div>
  </button>
</template>

<script lang="ts" setup>

interface Props {
  buttonText: string;
  loading?: boolean;
}

defineProps<Props>();
const emit = defineEmits(['click']);

const onClick = () => {
  emit('click');
};
</script>

<style scoped lang="scss">
button {
  @apply bg-elevated_button cursor-pointer text-white text-base border-none rounded-md px-4 py-2;
  @apply flex justify-center;
  padding: 10px;
  transition: background-color 0.3s ease;

  &:focus {
    outline: none;
  }
  &:hover {
    @apply bg-elevated_button_hover;
  }
}

button.loading {
  background-color: #8bc34a; /* Change color when loading */
  cursor: not-allowed;
}
</style>
