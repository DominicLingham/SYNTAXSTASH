<script setup lang="ts">
import UserDiary from '~/components/diary/UserDiary.vue'
</script>

<template>
  <div>
    <div class="sticky top-16 z-10 px-6 py-3 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800">
      <h1 class="text-xl font-bold text-zinc-900 dark:text-zinc-100">
        Diary
      </h1>
    </div>

    <div class="px-6 py-4">
      <UserDiary />
    </div>
  </div>
</template>
