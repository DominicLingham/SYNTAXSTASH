<template>
  <div>
    <div class="sticky top-16 z-10 px-6 py-3 backdrop-blur-md bg-white/80 dark:bg-zinc-950/80 border-b border-zinc-200 dark:border-zinc-800">
      <h1 class="text-xl font-bold text-zinc-900 dark:text-zinc-100">
        Feed
      </h1>
    </div>

    <div class="flex flex-col items-center justify-center py-24 px-8 text-center gap-5">
      <div class="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <UIcon name="material-symbols:group-rounded" class="text-3xl text-primary" />
      </div>
      <div class="flex flex-col gap-1">
        <h2 class="text-xl font-bold text-zinc-900 dark:text-zinc-100">
          Your feed is empty
        </h2>
        <p class="text-sm text-zinc-500 max-w-xs">
          When you connect with people, their public resources and diary entries will appear here.
        </p>
      </div>
      <UButton
        to="/dashboard/network"
        icon="material-symbols:person-add-rounded"
      >
        Find People
      </UButton>
    </div>
  </div>
</template>
