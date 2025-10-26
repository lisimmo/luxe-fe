<template>
  <transition
    enter-active-class="transition-opacity duration-300 ease-out"
    leave-active-class="transition-opacity duration-200 ease-in"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      @click.self="closeModal"
    >
      <!-- Overlay -->
      <div class="fixed inset-0 bg-black/50 transition-opacity" aria-hidden="true"></div>

      <!-- Modal container -->
      <div class="flex min-h-screen items-center justify-center p-4">
        <div
          class="relative w-full max-w-md transform overflow-hidden rounded-lg bg-white shadow-xl transition-all"
          :class="modalWidth"
        >
          <!-- Header -->
          <div v-if="title || $slots.header" class="flex items-center justify-between border-b border-gray-200 p-4">
            <h3 v-if="title" class="text-lg font-medium text-gray-900">
              {{ title }}
            </h3>
            <slot name="header"></slot>

            <button
              v-if="showCloseButton"
              type="button"
              class="text-gray-400 hover:text-gray-500 focus:outline-none"
              @click="closeModal"
            >
              <span class="sr-only">Close</span>
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Body -->
          <div class="p-6">
            <slot></slot>
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" class="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import {onMounted, onUnmounted, watch} from 'vue';

interface Props {
  isOpen: boolean;
  title?: string;
  showCloseButton?: boolean;
  closeOnClickOutside?: boolean;
  closeOnEsc?: boolean;
  width?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl';
}

const props = withDefaults(defineProps<Props>(), {
  isOpen: false,
  title: '',
  showCloseButton: true,
  closeOnClickOutside: true,
  closeOnEsc: true,
  width: 'md'
});

const emit = defineEmits<{
  (e: 'update:isOpen', value: boolean): void;
  (e: 'close'): void;
}>();

const modalWidth = {
  'sm': 'max-w-sm',
  'md': 'max-w-md',
  'lg': 'max-w-lg',
  'xl': 'max-w-xl',
  '2xl': 'max-w-2xl',
  '3xl': 'max-w-3xl',
  '4xl': 'max-w-4xl',
  '5xl': 'max-w-5xl',
  '6xl': 'max-w-6xl',
  '7xl': 'max-w-7xl'
}[props.width];

const closeModal = () => {
  if (props.closeOnClickOutside) {
    emit('update:isOpen', false);
    emit('close');
  }
};

const handleEscape = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.isOpen && props.closeOnEsc) {
    closeModal();
  }
};

onMounted(() => {
  if (props.closeOnEsc) {
    document.addEventListener('keydown', handleEscape);
  }

  // Prevent body scrolling when modal is open
  if (props.isOpen) {
    document.body.style.overflow = 'hidden';
  }
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape);
  document.body.style.overflow = '';
});

// Watch for isOpen changes to handle body scroll
watch(() => props.isOpen, (newVal) => {
  document.body.style.overflow = newVal ? 'hidden' : '';
});
</script>
