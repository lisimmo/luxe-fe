<template>
  <div class="min-h-screen flex items-center justify-center bg-cover bg-center"
       :style="{ backgroundImage: 'url(https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)' }">
    <div class="absolute inset-0 bg-black opacity-80"></div>

    <div class="relative w-full max-w-md px-8 py-12 mx-4 bg-[#f9f9f9] rounded-2xl shadow-xl sm:mx-0">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-pink-700 mb-2">Welcome Back</h1>
        <p class="text-gray-600">Sign in to your Luxe Beauty account</p>
      </div>

      <div class="space-y-6">
        <div>
          <input-field
              v-model="phone"
              name="phone"
              type="tel"
              placeholder="Phone Number"
              label="Phone Number"
              label-class="text-sm text-gray-700 mb-1"
              input-class="outline outline-gray-200"
          />
        </div>

        <div>
          <div class="flex justify-between items-center mb-1">
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <a href="#" class="text-sm text-pink-600 hover:text-pink-500">Forgot password?</a>
          </div>
          <input-field
              v-model="password"
              type="password"
              name="password"
              placeholder="••••••••"
              input-class="outline outline-gray-200"
          />
        </div>

        <div class="flex items-center">
          <input
            id="remember-me"
            type="checkbox"
            class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
          >
          <label for="remember-me" class="ml-2 block text-sm text-gray-700">
            Remember me
          </label>
        </div>

        <custom-button
            class="w-full filled !py-3"
            @click="handleLogin"
            :loading="isLoading"
        >
          Sign In
        </custom-button>
      </div>

      <div class="mt-6">
        <div class="relative">
          <div class="absolute inset-0 flex items-center">
            <div class="w-full border-t border-gray-300"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div class="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <span class="sr-only">Sign in with Google</span>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10c5.51 0 10-4.48 10-10S15.51 0 10 0zm4.64 11.8c-.2.6-.5 1.1-1 1.5-.5.4-1.1.6-1.8.6-.8 0-1.4-.2-1.9-.7-.5-.5-.7-1.1-.7-1.8 0-.3 0-.5.1-.7h5.3c0-.2 0-.4-.1-.5-.1-.2-.2-.3-.3-.4-.1-.1-.3-.2-.5-.2H8.9c0-.3.1-.5.2-.7.1-.2.3-.4.5-.5.2-.1.5-.2.8-.2.3 0 .6.1.8.2.2.1.4.3.5.5.1.2.2.4.2.7h2.3c-.1-.8-.4-1.5-.9-2.1-.5-.6-1.2-1-2-1.2-.8-.2-1.6-.1-2.3.3-.7.4-1.3 1-1.6 1.7-.3.7-.4 1.5-.2 2.3.2.8.6 1.5 1.2 2 .6.5 1.3.9 2.1 1.1.8.2 1.6.1 2.3-.2.7-.3 1.3-.8 1.7-1.5.2-.3.3-.6.4-1z" clip-rule="evenodd" />
            </svg>
          </button>

          <button
            type="button"
            class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <span class="sr-only">Sign in with Facebook</span>
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clip-rule="evenodd" />
            </svg>
          </button>
        </div>
      </div>

      <p class="mt-6 text-center text-sm text-gray-600">
        Don't have an account?
        <a href="#" class="font-medium text-pink-600 hover:text-pink-500">
          Sign up
        </a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import CustomButton from "@/components/forms/CustomButton.vue";
import InputField from "@/components/forms/InputField.vue";
import {useAuthStore} from "@/store/authStore.ts";
import {useLoadingStore} from "@/store/loadingStore.ts";
import {computed, ref} from 'vue';
import { useRouter } from 'vue-router';
import {useToast} from "vue-toastification";

const phone = ref('');
const password = ref('');
const router = useRouter();
const authStore = useAuthStore();
const loadingStore = useLoadingStore();
const toast = useToast();

const isLoading = computed(() => {
  return loadingStore.loading.isLoggingIn;
})


const handleLogin = async () => {
  try {
    await authStore.loginThunkAction(phone.value, password.value);
    router.push('/users');
  } catch (e: any) {
    console.error(e);
    console.error("big error");
    toast.error(e.message);
  }
};
</script>

<style scoped>
/* Custom styles if needed */
</style>
