<template>
  <header class="sticky top-0 z-40 bg-white border-b border-gray-200">
    <div class="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
      <!-- Brand and mobile menu button -->
      <div class="flex items-center">
        <button
            ref="sidebarButton"
            id="sidebar-button"
            @click="emit('update:isSidebarOpen', !isSidebarOpen)"
            class="mr-2 text-gray-500 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-pink-500 md:hidden"
        >
          <span class="sr-only">Open sidebar</span>
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
        </button>
        <div class="flex gap-2 items-center">
          <img src="/images/logo.png" alt="Luxe Beauty" class="w-10 h-10 rounded-full">
          <h1 class="text-xl font-bold text-pink-700">Luxe Beauty</h1>
        </div>
      </div>

      <!-- Right side items -->
      <div class="flex items-center
        ">
        <div class="relative ml-3">
          <button
              @click="isProfileOpen = !isProfileOpen"
              class="flex items-center max-w-xs text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
              id="user-menu"
              aria-expanded="false"
              aria-haspopup="true"
          >
            <span class="sr-only">Open user menu</span>
            <div class="h-8 w-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/>
              </svg>
            </div>
          </button>

          <!-- Profile dropdown -->
          <DropDownWrapper v-model:is-open="isProfileOpen" class="w-48">
            <div>
              <div class="flex items-center gap-2 p-3 hover:bg-gray-100 cursor-pointer" @click="logout">
                <LockIcon />
                <div>Sign Out</div>
              </div>
            </div>
          </DropDownWrapper>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">

import DropDownWrapper from "@/components/shared/DropDownWrapper.vue";
import {useAuthStore} from "@/store/authStore.ts";
import {ref} from "vue";
import LockIcon from "vue-material-design-icons/Lock.vue";
import {useRouter} from "vue-router";

interface Props {
  isSidebarOpen: boolean;
}

defineProps<Props>();
const emit = defineEmits(['update:isSidebarOpen'])
const router = useRouter();
const isProfileOpen = ref(false);
const authStore = useAuthStore();

const logout = () => {
  // Add your logout logic here
  authStore.logout();
  router.push('/login');
};
</script>


<style scoped>

</style>
