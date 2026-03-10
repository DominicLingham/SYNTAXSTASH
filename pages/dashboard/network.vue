<script lang="ts" setup>
import type { UserSearchResult } from '~/types/user'

const searchQuery = ref('')
const searchResults = ref<UserSearchResult[]>([])
const isSearching = ref(false)
const searchError = ref(false)

const isActiveSearch = computed(() => searchQuery.value.trim().length >= 2)

watchDebounced(searchQuery, async (q) => {
  if (q.trim().length < 2) {
    searchResults.value = []
    return
  }

  isSearching.value = true
  searchError.value = false

  try {
    searchResults.value = await $fetch<UserSearchResult[]>('/api/users/search', {
      query: { q: q.trim() },
    })
  }
  catch {
    searchError.value = true
    searchResults.value = []
  }
  finally {
    isSearching.value = false
  }
}, { debounce: 300 })

const tabs = [
  { label: 'Friends', slot: 'friends' as const },
  { label: 'Pending', slot: 'pending' as const },
]
</script>

<template>
  <div>
    <div class="sticky top-16 z-10 px-6 py-3 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800">
      <h1 class="text-xl font-bold text-zinc-900 dark:text-zinc-100">
        Network
      </h1>
    </div>

    <div class="px-6 py-4 flex flex-col gap-6">
      <!-- Network stats -->
      <div class="flex gap-6">
        <div class="flex flex-col">
          <span class="text-2xl font-bold text-zinc-900 dark:text-zinc-100">0</span>
          <span class="text-sm text-zinc-500">Friends</span>
        </div>
        <div class="w-px bg-zinc-200 dark:bg-zinc-800" />
        <div class="flex flex-col">
          <span class="text-2xl font-bold text-zinc-900 dark:text-zinc-100">0</span>
          <span class="text-sm text-zinc-500">Pending</span>
        </div>
      </div>

      <!-- Search -->
      <UInput
        v-model="searchQuery"
        placeholder="Search for people by username..."
        icon="material-symbols:search-rounded"
        size="lg"
        :loading="isSearching"
      />

      <!-- Search results -->
      <template v-if="isActiveSearch">
        <div v-if="isSearching" class="flex flex-col gap-1">
          <div
            v-for="i in 3"
            :key="i"
            class="h-16 rounded-xl bg-zinc-100 dark:bg-zinc-800/60 animate-pulse"
          />
        </div>

        <div v-else-if="searchError" class="flex flex-col items-center justify-center py-10 text-center gap-2">
          <UIcon name="material-symbols:error-rounded" class="text-3xl text-zinc-300 dark:text-zinc-600" />
          <p class="text-sm text-zinc-500">
            Something went wrong. Please try again.
          </p>
        </div>

        <div v-else-if="searchResults.length === 0" class="flex flex-col items-center justify-center py-10 text-center gap-2">
          <UIcon name="material-symbols:person-search-rounded" class="text-3xl text-zinc-300 dark:text-zinc-600" />
          <p class="text-sm text-zinc-500">
            No users found for "<span class="font-medium">{{ searchQuery }}</span>"
          </p>
        </div>

        <div v-else class="flex flex-col">
          <NetworkUserSearchResult
            v-for="result in searchResults"
            :key="result.id"
            :user="result"
          />
        </div>
      </template>

      <!-- Tabs: shown when not actively searching -->
      <UTabs v-else :items="tabs">
        <template #friends>
          <div class="flex flex-col items-center justify-center py-16 text-center gap-3">
            <UIcon name="material-symbols:group-rounded" class="text-5xl text-zinc-300 dark:text-zinc-700" />
            <h3 class="font-semibold text-zinc-900 dark:text-zinc-100">
              No friends yet
            </h3>
            <p class="text-sm text-zinc-500 max-w-xs">
              Your network is empty. Search for people to connect with.
            </p>
          </div>
        </template>

        <template #pending>
          <div class="flex flex-col items-center justify-center py-16 text-center gap-3">
            <UIcon name="material-symbols:schedule-rounded" class="text-5xl text-zinc-300 dark:text-zinc-700" />
            <h3 class="font-semibold text-zinc-900 dark:text-zinc-100">
              No pending requests
            </h3>
            <p class="text-sm text-zinc-500 max-w-xs">
              You don't have any incoming or outgoing friend requests right now.
            </p>
          </div>
        </template>
      </UTabs>
    </div>
  </div>
</template>
