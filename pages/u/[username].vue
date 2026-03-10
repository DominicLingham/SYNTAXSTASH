<script lang="ts" setup>
import type { PublicUserProfile } from '~/types/user'

const route = useRoute()
const authStore = useAuthStore()
const username = route.params.username as string

const { data: profile, error } = await useFetch<PublicUserProfile>(`/api/users/${username}`)

const isOwnProfile = computed(() =>
  authStore.user?.username === profile.value?.username,
)

function formatMemberSince(dateString: string) {
  return new Date(dateString).toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  })
}
</script>

<template>
  <UContainer class="max-w-2xl py-10">
    <!-- Back -->
    <UButton
      variant="ghost"
      color="neutral"
      icon="material-symbols:arrow-back-rounded"
      class="mb-6"
      @click="$router.back()"
    >
      Back
    </UButton>

    <!-- Not found -->
    <div v-if="error" class="flex flex-col items-center justify-center py-24 text-center gap-4">
      <UIcon name="material-symbols:person-off-rounded" class="text-6xl text-zinc-300 dark:text-zinc-700" />
      <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-100">
        User not found
      </h2>
      <p class="text-sm text-zinc-500">
        No account exists with the username @{{ username }}
      </p>
      <UButton to="/dashboard/network" variant="subtle">
        Back to Network
      </UButton>
    </div>

    <!-- Profile -->
    <div v-else-if="profile" class="flex flex-col gap-8">
      <!-- Header -->
      <div class="flex items-start gap-5">
        <UAvatar
          :src="profile.image || undefined"
          :alt="profile.name"
          size="3xl"
          class="ring-2 ring-zinc-200 dark:ring-zinc-700 shrink-0"
        />
        <div class="flex flex-col gap-1 min-w-0 pt-1">
          <div class="flex items-center gap-2 flex-wrap">
            <h1 class="text-2xl font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {{ profile.name }}
            </h1>
            <UBadge v-if="isOwnProfile" variant="subtle" color="primary" size="sm">
              You
            </UBadge>
          </div>
          <p class="text-sm text-zinc-500">
            @{{ profile.username }}
          </p>
          <p v-if="profile.bio" class="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            {{ profile.bio }}
          </p>
          <p class="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Member since {{ formatMemberSince(profile.createdAt) }}
          </p>
        </div>
      </div>

      <!-- Actions -->
      <div v-if="!isOwnProfile" class="flex gap-3">
        <UButton
          icon="material-symbols:person-add-rounded"
          disabled
        >
          Add to Network
        </UButton>
      </div>
      <div v-else>
        <UButton
          to="/dashboard/account"
          variant="subtle"
          icon="material-symbols:edit"
        >
          Edit Profile
        </UButton>
      </div>

      <UDivider />

      <!-- Stats placeholder -->
      <div class="flex gap-8">
        <div class="flex flex-col items-center">
          <span class="text-xl font-bold text-zinc-900 dark:text-zinc-100">0</span>
          <span class="text-xs text-zinc-500">Resources</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-xl font-bold text-zinc-900 dark:text-zinc-100">0</span>
          <span class="text-xs text-zinc-500">Diary Entries</span>
        </div>
        <div class="flex flex-col items-center">
          <span class="text-xl font-bold text-zinc-900 dark:text-zinc-100">0</span>
          <span class="text-xs text-zinc-500">Friends</span>
        </div>
      </div>
    </div>
  </UContainer>
</template>
