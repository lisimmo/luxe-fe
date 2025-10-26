<template>
  <tr class="hover:bg-gray-50">
    <td class="px-6 py-4 whitespace-nowrap">
      <div class="flex gap-3">
        <UserAvatar :initial="user.initial"/>
        <div>
          <div class="text-sm font-medium text-gray-900">{{ user.fullName }}</div>
          <div class="text-sm text-gray-500">{{ user.phoneNumber }}</div>
        </div>
      </div>
    </td>
    <td class="px-6 py-4 whitespace-nowrap">
      <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
        {{ user.points }}
      </span>
    </td>
    <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
      <button @click="openEditModal(user)" class="text-blue-600 hover:text-blue-900 mr-4">
        Edit
      </button>
    </td>
  </tr>
</template>

<script setup lang="ts">

import {User} from "@/models/User.ts";
import UserAvatar from "@pages/dashboard/users/components/UserAvatar.vue";

interface Props {
  user: User,
}

defineProps<Props>();
const emit = defineEmits(['editUser']);

function openEditModal(user: User) {
  emit('editUser', user);
}

</script>


<style scoped>

</style>
