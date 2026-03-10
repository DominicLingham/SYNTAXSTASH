export function useSidebar() {
  const isMobileOpen = useState('sidebar-mobile-open', () => false)

  function closeMobile() {
    isMobileOpen.value = false
  }

  function toggleMobile() {
    isMobileOpen.value = !isMobileOpen.value
  }

  return { isMobileOpen, closeMobile, toggleMobile }
}
