<script lang="ts" setup>
import type { UserSearchResult } from '~/types/user'

defineProps<{ user: UserSearchResult }>()
</script>

<template>
  <NuxtLink
    :to="`/u/${user.username}`"
    class="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors"
  >
    <UAvatar
      :src="user.image || undefined"
      :alt="user.name"
      size="md"
      class="shrink-0"
    />
    <div class="flex flex-col min-w-0 flex-1">
      <span class="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">
        {{ user.name }}
      </span>
      <span class="text-xs text-zinc-500 truncate">@{{ user.username }}</span>
      <span
        v-if="user.bio"
        class="text-xs text-zinc-400 dark:text-zinc-500 truncate mt-0.5"
      >
        {{ user.bio }}
      </span>
    </div>
    <UButton
      icon="material-symbols:person-add-rounded"
      size="sm"
      variant="subtle"
      color="primary"
      disabled
      class="shrink-0"
      @click.stop
    />
  </NuxtLink>
</template>
