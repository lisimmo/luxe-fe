<template>
  <div class="custom-input">
    <label :for="name" :class="labelClass">{{ label }}</label>
    <textarea
        :id="name"
        :name="name"
        :rows="rows"
        :placeholder="placeholder"
        v-model="inputValue"
        @input="onInput"
        :class="inputClass"
        :disabled="disabled"
        :readonly="readonly"
    />
  </div>
</template>

<script setup lang="ts">

import {ref} from "vue";

interface Props {
  label?: string,
  labelClass?: string,
  inputClass?: string,
  name?: string,
  rows?: number,
  disabled?: boolean,
  readonly?: boolean,
  type?: string,
  placeholder?: string,
  modelValue?: string | null,
}

const props = withDefaults(defineProps<Props>(), {
  rows: 2,
  disabled: false,
  readonly: false,
  type: 'text',
  placeholder: '',
  modelValue: null,
});
const emit = defineEmits(['input', 'update:modelValue']);
const inputValue = ref<string>(props.modelValue ?? '');

function onInput(event: any){
  emit('update:modelValue', event.target.value);
  emit('input', inputValue.value);
}

</script>

<style scoped lang="scss">
label {
  display: block;
  margin-bottom: 8px;
}

textarea {
  width: 100%;
  padding: 10px;
  font-size: 16px;
  border-radius: 4px;
  box-sizing: border-box;
  &::placeholder {
    color: var(--color-gray-400);
  }

  &:focus-visible{
    outline: 1px solid var(--color-pink-700);
  }

  &:disabled{
    @apply bg-disabled_input_bg text-disabled_input_text;
  }
}
</style>
