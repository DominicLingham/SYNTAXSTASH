<script lang="ts" setup>
import UserDropdown from '../auth/UserDropdown.vue'
import ThemeToggle from './ThemeToggle.vue'

const authStore = useAuthStore()
const { toggleMobile } = useSidebar()
</script>

<template>
  <nav class="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200/50 dark:border-zinc-800/50">
    <UContainer>
      <div class="flex justify-between items-center py-3">
        <div class="flex items-center gap-3">
          <UButton
            v-if="authStore.user"
            class="lg:hidden"
            icon="material-symbols:menu-rounded"
            variant="ghost"
            color="neutral"
            @click="toggleMobile"
          />
          <NuxtLink
            :to="authStore.user ? '/dashboard' : '/'"
            class="flex items-center"
          >
            <img
              src="/SyntaxStashLogoFull.png"
              width="180px"
              class="dark:brightness-110"
            >
          </NuxtLink>
        </div>

        <div class="flex items-center gap-3">
          <UButton
            v-if="!authStore.user"
            to="/login"
          >
            Get started
          </UButton>
          <UButton
            v-if="authStore.user"
            icon="material-symbols:notifications-rounded"
            variant="ghost"
            color="neutral"
            disabled
          />
          <div class="hidden lg:flex items-center gap-3">
            <UserDropdown />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </UContainer>
  </nav>
</template>

<style>

</style>
