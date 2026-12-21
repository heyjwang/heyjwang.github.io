export function scrollToHash(hash, offset = 80) {
  const id = hash.replace('#', '')
  const target = document.getElementById(id)

  if (target) {
    const targetTop = target.getBoundingClientRect().top + window.scrollY - offset

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: 'smooth',
    })
  }
}
