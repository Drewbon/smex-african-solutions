const chapterLinks = document.querySelectorAll('.proposal-index nav a')
const chapters = [...chapterLinks]
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter((chapter) => chapter instanceof HTMLElement)

if ('IntersectionObserver' in window && chapters.length > 0) {
  const chapterObserver = new IntersectionObserver((entries) => {
    const activeEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]

    if (!activeEntry) return

    chapterLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${activeEntry.target.id}`) {
        link.setAttribute('aria-current', 'location')
      } else {
        link.removeAttribute('aria-current')
      }
    })
  }, { rootMargin: '-15% 0px -65% 0px', threshold: [0, 0.1, 0.35] })

  chapters.forEach((chapter) => chapterObserver.observe(chapter))
}
