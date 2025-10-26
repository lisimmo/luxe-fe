<template>
  <base-modal v-model:is-open="isOpen" @close="closeModal">
    <template #header>
      <h2>Edit User</h2>
    </template>
    <div class="flex flex-col gap-3">
      <input-field
          v-model="kUser.firstName"
          type="text"
          name="k999"
          label="First Name"
          label-class="text-sm text-gray-700"
          input-class="outline outline-gray-200"
      />
      <input-field
          v-model="kUser.lastName"
          type="text"
          name="l999"
          label="Last name"
          label-class="text-sm text-gray-700"
          input-class="outline outline-gray-200"
      />
      <input-field
          :readonly="!!kUser.id"
          :disabled="!!kUser.id"
          v-model="kUser.phoneNumber"
          type="tel"
          name="p009"
          label="Phone number"
          label-class="text-sm text-gray-700"
          input-class="outline outline-gray-200"
      />
      <div class="flex gap-2 items-center">
        <div class="flex-1">
          <input-field
              v-model="kUser.points"
              type="tel"
              label="Loyalty Points"
              label-class="text-sm text-gray-700"
              input-class="outline outline-gray-200"
          />
        </div>
        <div class="flex gap-4 pt-5">
          <div><PlusIcon @click="incrementPoints"/></div>
          <div><MinusIcon @click="decrementPoints"/></div>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <custom-button class="outlined" @click="emit('update:isOpen', false)">Cancel</custom-button>
        <custom-button class="filled" @click="save">Save</custom-button>
      </div>
    </template>
  </base-modal>
</template>

<script setup lang="ts">

import CustomButton from "@/components/forms/CustomButton.vue";
import InputField from "@/components/forms/InputField.vue";
import BaseModal from "@/components/shared/BaseModal.vue";
import {User} from "@/models/User.ts";
import {useUsersStore} from "@/store/usersStore.ts";
import {ref, watch} from "vue";
import {useToast} from "vue-toastification";
import PlusIcon from "vue-material-design-icons/Plus.vue";
import MinusIcon from "vue-material-design-icons/Minus.vue";

interface Props {
  isOpen: boolean,
  user: User
}

const props = defineProps<Props>();

const emit = defineEmits(['update:isOpen']);

const isOpen = ref(props.isOpen);
const kUser = ref(props.user);
const usersStore = useUsersStore();
const toast = useToast();

const pointsInstalment = 100; // => N100

const closeModal = () => {
  emit('update:isOpen', false);
};

const save = async () => {
  try {
    if (!!kUser.value.id){
      // update user
      await usersStore.updateUser(kUser.value);
      toast.success('User updated successfully');
    } else {
      kUser.value.role = 'customer';
      kUser.value.password = 'password';
      await usersStore.createUser(kUser.value);
      toast.success('User created successfully');
    }
    emit('update:isOpen', false);
  } catch (e) {
    toast.error(`Failed to create/edit user - ${e}`);
  }
};

const incrementPoints = () => {
  kUser.value.addPoints(pointsInstalment);
};

const decrementPoints = () => {
  kUser.value.deductPoints(pointsInstalment);
};

watch(() => props.isOpen, (newVal) => {
  isOpen.value = newVal;
});

watch(isOpen, (newVal) => {
  if (!newVal) {
    emit('update:isOpen', false);
  }
});
</script>


<style scoped>

</style>
