<template>
  <div
      class="w-14 h-8 flex items-center bg-gray-500 rounded-full p-1 duration-300 cursor-pointer"
      :class="{ '!bg-green-800': value }"
      :aria-checked="value"
      @click="toggle"
  >
    <div
        class="bg-white w-6 h-6 rounded-full shadow-md transform duration-300"
        :class="{ 'translate-x-6': value }"
    ></div>
  </div>
</template>

<script setup lang="ts">

interface Props {
  value: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits(['update:value'])

function toggle() {
  emit('update:value', !props.value)
}
</script>


<style scoped lang="scss">

</style>
