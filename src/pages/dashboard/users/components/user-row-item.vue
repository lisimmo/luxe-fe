<template>
  <div class="px-4 py-4 sm:px-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center flex-1">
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
      <div class="ml-3 flex-shrink-0">
        <custom-button v-if="!mq.mobile" @click="handleEditUser">Edit</custom-button>
        <PencilIcon v-if="mq.mobile" @click="handleEditUser"  class="w-5 h-5 text-gray-400" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

import CustomButton from "@/components/forms/CustomButton.vue";
import Pill from "@/components/shared/Pill.vue";
import {User} from "@/models/User.ts";
import UserAvatar from "@pages/dashboard/users/components/UserAvatar.vue";
import PencilIcon from "vue-material-design-icons/Pencil.vue";
// @ts-ignore
import { useMq  } from "vue3-mq";



interface Props {
  user: User
}

const props = defineProps<Props>();

const emit = defineEmits(['edit']);
const mq = useMq();




const handleEditUser = () => {
  emit('edit', props.user);
};

</script>


<style scoped lang="scss">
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
