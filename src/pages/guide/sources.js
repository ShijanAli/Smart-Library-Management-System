// Reads the ready-made page code that members copy from the guide.
// The code lives in ./code as text files (AboutPage.jsx.txt ...), NOT as real pages, so the
// real page files in src/pages stay empty "not built yet" stubs until a member pastes the code.
const loaders = import.meta.glob('./code/*.txt', { query: '?raw', import: 'default' })

const cache = new Map()

// path = where the member pastes it, e.g. 'src/pages/about/AboutPage.jsx'.
// Returns a promise of the code text. The same promise is reused, so React's use() can read it.
export function loadSource(path) {
  if (!cache.has(path)) {
    const file = path.slice(path.lastIndexOf('/') + 1)
    cache.set(path, loaders[`./code/${file}.txt`]())
  }
  return cache.get(path)
}
