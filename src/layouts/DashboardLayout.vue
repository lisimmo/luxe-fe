<template>
  <div
      class="min-h-screen bg-gray-50 flex flex-col touch-none"
      @touchstart="handleTouchStart"
      @touchmove="handleTouchMove"
      @touchend="handleTouchEnd"
  >
    <!-- Top Bar -->
    <top-bar v-model:is-sidebar-open="isSidebarOpen"/>

    <div class="flex flex-1 overflow-hidden relative">
      <!-- Sidebar -->
      <side-bar v-model:is-sidebar-open="isSidebarOpen"/>

      <!-- Overlay for mobile -->
      <div
          v-if="isMobile && isSidebarOpen"
          class="fixed inset-0 bg-black opacity-50 z-20 lg:hidden"
          @click="isSidebarOpen = false"
      ></div>

      <!-- Main content -->
      <main
          class="flex-1 overflow-y-auto focus:outline-none transition-transform duration-300 ease-in-out"
          :class="{'translate-x-64': isSidebarOpen && isMobile}"
      >
        <div class="py-6">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <router-view/>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import SideBar from "@/layouts/dashboard/components/side-bar.vue";
import TopBar from "@/layouts/dashboard/components/top-bar.vue";
import {onMounted, onUnmounted, ref} from 'vue';

const isSidebarOpen = ref(false);
const touchStartX = ref(0);
const touchEndX = ref(0);
const isMobile = ref(false);

const handleResize = () => {
  isMobile.value = window.innerWidth < 1024; // lg breakpoint
  isSidebarOpen.value = !isMobile.value;
};

const handleTouchStart = (e: TouchEvent) => {
  if (!isMobile.value) return;
  if (!e.touches || !e.touches[0]) return;
  touchStartX.value = e.touches[0].clientX;
};

const handleTouchMove = (e: TouchEvent) => {
  if (!isMobile.value) return;
  if (!e.touches || !e.touches[0]) return;
  touchEndX.value = e.touches[0].clientX;

  // Prevent scrolling when swiping horizontally
  const touchDiff = touchStartX.value - touchEndX.value;
  if (Math.abs(touchDiff) > 10) {
    e.preventDefault();
  }
};

const handleTouchEnd = () => {
  if (!isMobile.value) return;

  const touchDiff = touchStartX.value - touchEndX.value;
  const swipeThreshold = 50; // Minimum distance to trigger swipe

  // Swipe right to open
  if (touchDiff < -swipeThreshold) {
    isSidebarOpen.value = true;
  }
  // Swipe left to close
  else if (touchDiff > swipeThreshold && isSidebarOpen.value) {
    isSidebarOpen.value = false;
  }

  // Reset values
  touchStartX.value = 0;
  touchEndX.value = 0;
};

// Close sidebar when route changes (on mobile)
const closeSidebarOnMobile = () => {
  if (isMobile.value) {
    isSidebarOpen.value = false;
  }
};

onMounted(() => {
  handleResize();
  window.addEventListener('resize', handleResize);
  window.addEventListener('routeChange', closeSidebarOnMobile);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
  window.removeEventListener('routeChange', closeSidebarOnMobile);
});

</script>
