<template>
  <div>
    <div class="mb-6 flex justify-between items-center">
      <h1 class="text-2xl font-semibold text-gray-800">Loyalty Management</h1>
    </div>

    <!-- Search and Filter -->
    <div class="bg-white rounded-lg shadow p-4 mb-6">
      <div class="flex flex-col md:flex-row gap-4">
        <div class="flex-1">
          <input-field
              v-model="searchQuery"
              type="text"
              placeholder="Search by name or phone..."
              input-class="outline outline-gray-200"
          />
        </div>
      </div>
    </div>

    <!-- Users Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
          <tr>
            <table-header v-for="title in ['Name', 'Points', '']" :title="title"/>
          </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
          <loyalty-row-item
              v-for="user in paginatedUsers"
              :key="user.id"
              :user="user"
              @edit-user="openEditModal"
          />
          <tr v-if="filteredUsers.length === 0">
            <td colspan="4" class="px-6 py-4 text-center text-sm text-gray-500">
              No users found
            </td>
          </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <Pagination
          v-model:current-page="currentPage"
          :items-per-page="itemsPerPage"
          :total-items="filteredUsers.length"
          :total-pages="totalPages"
      />
    </div>

    <!-- Edit Loyalty Points Modal -->
    <edit-loyalty-modal
        v-model:is-open="showEditModal"
        @close="closeEditModal"
        @save="savePoints"
    />
  </div>
</template>

<script setup lang="ts">
import InputField from "@/components/forms/InputField.vue";
import Pagination from "@/components/shared/Pagination.vue";
import {User} from "@/models/User.ts";
import EditLoyaltyModal from "@pages/dashboard/loyalty/components/edit-loyalty-modal.vue";
import LoyaltyRowItem from "@pages/dashboard/loyalty/components/loyalty-row-item.vue";
import TableHeader from "@pages/dashboard/loyalty/components/table-header.vue";
import {computed, ref, watch} from 'vue';
import {useToast} from 'vue-toastification';

const toast = useToast();

// Sample data - replace with actual API call
const users = ref<User[]>([
  User.fromObject({id: 1, firstName: 'John', lastName: 'Doe', phoneNumber: '+1234567890', points: 150}),
  User.fromObject({id: 2, firstName: 'Jane', lastName: 'Smith', phoneNumber: '+1987654321', points: 75}),
  User.fromObject({id: 3, firstName: 'Bob', lastName: 'Johnson', phoneNumber: '+1122334455', points: 200}),
  User.fromObject({id: 4, firstName: 'Alice', lastName: 'Williams', phoneNumber: '+1444555666', points: 50}),
  User.fromObject({id: 5, firstName: 'Charlie', lastName: 'Brown', phoneNumber: '+1777888999', points: 300}),
]);

// Search and filter
const searchQuery = ref('');
const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value;
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(
      user =>
          user.fullName.toLowerCase().includes(query) ||
          user.phoneNumber.includes(query)
  );
});

// Pagination
const itemsPerPage = 10;
const currentPage = ref(1);
const totalPages = computed(() => Math.ceil(filteredUsers.value.length / itemsPerPage));

const paginatedUsers = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return filteredUsers.value.slice(start, end);
});

// Modal state
const showEditModal = ref(false);
const selectedUser = ref<User | null>(null);

// Modal methods
const openEditModal = (user: User) => {
  selectedUser.value = User.fromObject(user);
  showEditModal.value = true;
};

const closeEditModal = () => {
  showEditModal.value = false;
  selectedUser.value = null;
};

const savePoints = (points: number) => {
  if (!selectedUser.value) return;


  // Find the user in the array and update their points
  const userIndex = users.value.findIndex(u => u.id === selectedUser.value?.id);
  if (userIndex !== -1) {
    if (!users.value[userIndex]!.points) {
      users.value[userIndex]!.points = 0;
    }
    users.value[userIndex]!.points += Number(points);

    // Show success message
    const action = points >= 0 ? 'added to' : 'deducted from';
    const absPoints = Math.abs(points);
    toast.success(`${absPoints} points ${action} ${selectedUser.value.fullName}'s account`);


    closeEditModal();
  }
};

// Watch for changes in search query to reset to first page
watch(searchQuery, () => {
  currentPage.value = 1;
});
</script>

