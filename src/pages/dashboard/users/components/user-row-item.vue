<template>
  <div class="px-4 py-4 sm:px-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center">
        <UserAvatar :initial="user.initial"/>
        <div class="ml-4">
          <div class="text-sm font-medium text-gray-900">{{ user.fullName }}</div>
          <div class="text-sm text-gray-500">{{ user.phoneNumber }}</div>
          <div class="text-sm text-gray-900 font-bold mt-1">₦{{ user.points }}</div>
        </div>
      </div>
      <div class="ml-2 flex-shrink-0 flex">
        <pill class="pill" :class="user.role">{{ user.role }}</pill>
      </div>
      <div class="ml-4 flex-shrink-0">
        <custom-button @click="handleEditUser">Edit</custom-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import CustomButton from "@/components/forms/CustomButton.vue";
import Pill from "@/components/shared/Pill.vue";
import {User} from "@/models/User.ts";
import UserAvatar from "@pages/dashboard/users/components/UserAvatar.vue";

interface Props {
  user: User
}

const props = defineProps<Props>();

const emit = defineEmits(['edit']);

const handleEditUser = () => {
  emit('edit', props.user);
};

</script>


<style scoped>
@reference "tailwindcss";

.pill {

  &.admin {
    @apply bg-purple-100 text-purple-800;
  }

  &.manager {
    @apply bg-blue-100 text-blue-800;
  }

  &.customer {
    @apply bg-green-100 text-green-800;
  }
}
</style>
