<script lang="ts" setup>
const { data: account } = await useFetch<AccountDetails>('/api/account')
const route = useRoute()
const { isMobileOpen, closeMobile } = useSidebar()

const COLLAPSED_W = 52
const EXPANDED_W = 220

const isOpen = ref(false)
const breakpoints = useBreakpoints({ lg: 1024 })
const isLg = breakpoints.greaterOrEqual('lg')

// Labels & expanded layout visible when desktop-open or on mobile (always full-width when overlaid)
const showLabels = computed(() => isOpen.value || !isLg.value)

const sidebarStyle = computed(() => {
  if (!isLg.value)
    return { width: `${EXPANDED_W}px` }

  return {
    width: `${isOpen.value ? EXPANDED_W : COLLAPSED_W}px`,
    transition: 'width 480ms cubic-bezier(0.34, 1.56, 0.64, 1)',
  }
})

// Close mobile sidebar on navigation
watch(() => route.path, closeMobile)

// Close mobile sidebar when resizing to desktop
watch(isLg, (val) => {
  if (val)
    closeMobile()
})

// Prevent body scroll while mobile sidebar is open
watch(isMobileOpen, (val) => {
  if (import.meta.client)
    document.body.style.overflow = val ? 'hidden' : ''
})

onUnmounted(() => {
  if (import.meta.client)
    document.body.style.overflow = ''
})

const navItems = [
  { label: 'Feed', icon: 'material-symbols:home-rounded', to: '/dashboard' },
  { label: 'Resources', icon: 'material-symbols:folder-rounded', to: '/dashboard/resources' },
  { label: 'Diary', icon: 'mingcute:diary-fill', to: '/dashboard/diary' },
  { label: 'Network', icon: 'material-symbols:group-rounded', to: '/dashboard/network' },
]

function isActive(to: string) {
  if (to === '/dashboard')
    return route.path === '/dashboard'
  return route.path.startsWith(to)
}
</script>

<template>
  <div class="flex-1 flex">
    <!-- Mobile backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      leave-active-class="transition-opacity duration-200 ease-in"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileOpen"
        class="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        @click="closeMobile"
      />
    </Transition>

    <!-- Sidebar -->
    <div
      class="
        shrink-0 group
        fixed top-16 left-0 h-[calc(100vh-64px)] z-50 shadow-xl
        lg:sticky lg:z-auto lg:shadow-none lg:self-start
        transition-transform duration-300 ease-in-out
        lg:transition-none
      "
      :class="isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
      :style="sidebarStyle"
    >
      <!-- Inner container: clips overflowing label text -->
      <div class="w-full h-full overflow-hidden flex flex-col py-3 bg-white dark:bg-zinc-950 lg:bg-transparent lg:dark:bg-transparent">
        <!-- Profile link -->
        <ULink
          to="/dashboard/account"
          class="flex items-center gap-2.5 rounded-lg px-2 py-2 mb-2 transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800/60 overflow-hidden"
          @click="closeMobile"
        >
          <UAvatar
            :src="account?.image || undefined"
            :alt="account?.name"
            size="xs"
            class="shrink-0"
          />
          <div
            class="flex flex-col min-w-0 transition-opacity duration-150"
            :class="showLabels ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'"
          >
            <span class="font-semibold text-xs leading-tight truncate text-zinc-900 dark:text-zinc-100 whitespace-nowrap">
              {{ account?.name }}
            </span>
            <span class="text-[11px] text-zinc-400 truncate whitespace-nowrap">@{{ account?.username }}</span>
          </div>
        </ULink>

        <!-- Nav items -->
        <nav class="flex flex-col flex-1 gap-0.5">
          <ULink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="flex items-center rounded-lg px-2 py-2 transition-colors text-sm"
            :class="[
              showLabels ? 'gap-3' : 'gap-0 justify-center',
              isActive(item.to)
                ? 'bg-primary/10 text-primary font-semibold'
                : 'text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-900 dark:hover:text-zinc-100',
            ]"
            @click="closeMobile"
          >
            <UIcon :name="item.icon" class="text-lg shrink-0" />
            <span
              class="whitespace-nowrap transition-opacity duration-150"
              :class="showLabels ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'"
            >
              {{ item.label }}
            </span>
          </ULink>
        </nav>

        <!-- Mobile close button -->
        <button
          class="lg:hidden flex items-center gap-3 rounded-lg px-2 py-2 mt-2 transition-colors text-sm text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60 hover:text-zinc-600 dark:hover:text-zinc-300"
          @click="closeMobile"
        >
          <UIcon name="material-symbols:close-rounded" class="text-lg shrink-0" />
          <span class="whitespace-nowrap">Close</span>
        </button>
      </div>

      <!-- Pill handle toggle: desktop only, centered on the border-l of <main> -->
      <button
        class="
          hidden lg:flex
          absolute top-1/2 -translate-y-1/2 -right-[26px] z-20
          h-10 w-5 rounded-full
          bg-white dark:bg-zinc-900
          border border-zinc-200 dark:border-zinc-700
          shadow-sm items-center justify-center
          opacity-0 group-hover:opacity-100
          transition-all duration-200
          hover:scale-110 hover:shadow-md hover:border-primary/40 hover:text-primary
          text-zinc-400 cursor-pointer
        "
        @click="isOpen = !isOpen"
      >
        <UIcon
          name="material-symbols:chevron-right-rounded"
          class="text-xs transition-transform duration-500 ease-in-out"
          :class="isOpen ? 'rotate-180' : 'rotate-0'"
        />
      </button>
    </div>

    <!-- Center content -->
    <main class="flex-1 min-w-0 lg:border-l lg:border-zinc-200 lg:dark:border-zinc-800 lg:ml-4">
      <NuxtPage />
    </main>
  </div>
</template>
