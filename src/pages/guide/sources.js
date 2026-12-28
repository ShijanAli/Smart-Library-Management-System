// Reads the real source code of the page files, so the guide can show it.
// Nothing is copied by hand: edit a page and the guide shows the new code.
const loaders = import.meta.glob('/src/pages/**/*Page.jsx', {
  query: '?raw',
  import: 'default',
})

const cache = new Map()

// Returns a promise of the file text. The same promise is reused, so React's use() can read it.
export function loadSource(path) {
  if (!cache.has(path)) cache.set(path, loaders[`/${path}`]())
  return cache.get(path)
}
