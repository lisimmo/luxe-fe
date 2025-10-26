<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Users</h1>
        <p class="mt-1 text-sm text-gray-500">Manage your store's users and their permissions</p>
      </div>
      <custom-button class="filled whitespace-nowrap" @click="handleAddUser">Add User</custom-button>
    </div>

    <!-- User List -->
    <div class="bg-white shadow overflow-hidden sm:rounded-lg">
      <div class="px-4 py-5 sm:px-6 border-b border-gray-200">
        <div class="flex items-center justify-between">
          <h3 class="text-lg leading-6 font-medium text-gray-900 mobile:hidden">User List</h3>
          <div class="mt-1 max-w-lg w-full">
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyIcon class="h-5 w-5 text-gray-400" aria-hidden="true"/>
              </div>
              <input-field
                  v-model="searchQuery"
                  type="text"
                  placeholder="Search by name or phone..."
                  input-class="outline outline-gray-200 !pl-12"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="bg-white overflow-hidden">
        <ul class="divide-y divide-gray-200">
          <li v-for="user in users" :key="user.id">
            <user-row-item :user="user" @edit="handleEditUser"/>
          </li>
        </ul>
      </div>
      <pagination :total-pages="10" :total-items="100" :items-per-page="5" :current-page="1"/>
    </div>

    <edit-user-modal
        v-if="isEditModalOpen"
        v-model:is-open="isEditModalOpen"
        :user="selectedUser"
    />
  </div>
</template>

<script setup lang="ts">
import CustomButton from "@/components/forms/CustomButton.vue";
import InputField from "@/components/forms/InputField.vue";
import Pagination from "@/components/shared/Pagination.vue";
import {User} from "@/models/User.ts";
import {useUsersStore} from "@/store/usersStore.ts";
import EditUserModal from "@pages/dashboard/users/components/edit-user-modal.vue";
import UserRowItem from "@pages/dashboard/users/components/user-row-item.vue";
import {plainToInstance} from "class-transformer";
import {debounce} from "lodash";
import {computed, onMounted, ref, watch} from "vue";
import MagnifyIcon from "vue-material-design-icons/Magnify.vue";


const usersStore = useUsersStore();
const searchQuery = ref('');
const isEditModalOpen = ref(false);
const selectedUser = ref<User>(User.fromObject({}));

onMounted(() => {
  usersStore.fetchUsers();
});

const users = computed(() => {
  if (searchQuery.value && searchQuery.value.length > 2) {
    return plainToInstance(User, Object.values(usersStore.searchResults)) as User[];
  }
  return plainToInstance(User, Object.values(usersStore.users)) as User[];
});

const handleAddUser = () => {
  selectedUser.value = User.fromObject({});
  isEditModalOpen.value = true;
};

const handleEditUser = (user: User) => {
  selectedUser.value = user;
  isEditModalOpen.value = true;
};

const debouncedSearch = debounce((query: string) => {
  usersStore.searchUsers({
    search: query,
  });
}, 1000);

watch(searchQuery, debouncedSearch);

</script>
