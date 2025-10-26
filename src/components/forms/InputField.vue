<template>
  <div class="custom-input">
    <label :for="name" :class="labelClass">{{ label }}</label>
    <input
        :type="type"
        :id="name"
        :name="name"
        :placeholder="placeholder"
        v-model="inputValue"
        @input="onInput"
        :class="inputClass"
        :disabled="disabled"
        :readonly="readonly"
        autocomplete="new-password"
        data-lpignore="true"
    />
  </div>
</template>

<script setup lang="ts">
import {ref, watch} from "vue";

interface Props {
  label?: string,
  labelClass?: string,
  inputClass?: string,
  name?: string,
  disabled?: boolean,
  readonly?: boolean,
  type?: string,
  placeholder?: string,
  modelValue?: string | number | null,
}

// @ts-ignore
const props = withDefaults(defineProps<Props>(), {
  label: '',
  labelClass: '',
  inputClass: '',
  name: '',
  disabled: false,
  readonly: false,
  type: 'text',
  placeholder: '',
  modelValue: null,
});
const emit = defineEmits(['input', 'update:modelValue']);
const inputValue = ref<string | number | null | undefined>(props.modelValue ?? '');

function onInput(event: any){
  emit('update:modelValue', event.target.value);
  emit('input', inputValue.value);
}

watch(() => props.modelValue, (newVal) => {
  inputValue.value = newVal;
});

</script>

<style scoped lang="scss">
label {
  display: block;
  margin-bottom: 8px;
}

input {
  @apply w-full p-2.5 text-gray-500 border border-gray-300 rounded-md outline-none;

  &::placeholder {
    @apply text-gray-400;
  }

  &:focus-visible{
    @apply border-pink-700;
  }

  &:disabled{
    @apply cursor-not-allowed border-gray-400 bg-gray-100 text-gray-500;
  }

  &:readonly{
    @apply cursor-not-allowed border-gray-400 bg-gray-100 text-gray-500;
  }
}
</style>
