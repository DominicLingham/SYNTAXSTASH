<script lang="ts" setup>
const searchQuery = ref('')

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

      <UInput
        v-model="searchQuery"
        placeholder="Search for people by username..."
        icon="material-symbols:search-rounded"
        disabled
        size="lg"
      />

      <UTabs :items="tabs">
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
