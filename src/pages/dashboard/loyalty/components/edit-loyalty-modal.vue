<template>
  <BaseModal v-model:isOpen="isOpen" title="Edit Loyalty Point" width="lg">
    <div class="mt-2">
      <div class="mb-4">
        <input-field
            v-model="pointsToEdit"
            id="points"
            placeholder="Enter points (negative to deduct)"
            type="number"
            label="Points to Add/Deduct"
            labelClass="text-sm text-gray-700"
            input-class="outline outline-gray-200"
        />
      </div>
      <div class="mb-4">
        <text-area-field
            v-model="editReason"
            id="reason"
            placeholder="Reason for adjustment"
            label="Reason (Optional)"
            labelClass="text-sm text-gray-700"
            input-class="outline outline-gray-200"
        />
      </div>
    </div>

    <!-- Named slot for footer -->
    <template #footer>
      <div class="flex gap-2">
        <custom-button @click="closeEditModal" class="outlined">Cancel</custom-button>
        <custom-button @click="savePoints" class="filled">Save</custom-button>
      </div>
    </template>
  </BaseModal>
</template>

<script setup lang="ts">

import CustomButton from "@/components/forms/CustomButton.vue";
import InputField from "@/components/forms/InputField.vue";
import TextAreaField from "@/components/forms/TextAreaField.vue";
import BaseModal from "@/components/shared/BaseModal.vue";
import {ref, watch} from "vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
});
const emit = defineEmits(['close', 'save', 'update:isOpen']);

const pointsToEdit = ref('');
const editReason = ref('');
const isOpen = ref(props.isOpen);

const closeEditModal = () => {
  isOpen.value = false;
  emit('update:isOpen', false);
  emit('close');
};

const savePoints = () => {
  emit('save', pointsToEdit.value, editReason.value);
  closeEditModal();
};

watch(() => props.isOpen, (newVal) => {
  isOpen.value = newVal;
  pointsToEdit.value = '';
  editReason.value = '';
});

watch(isOpen, (newVal) => {
  if (!newVal) {
    pointsToEdit.value = '';
    editReason.value = '';
    emit('update:isOpen', false);
  }
});
</script>


<style scoped>

</style>
