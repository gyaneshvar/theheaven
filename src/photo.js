const SIZES = {
  1: [1280, 960], 2: [1280, 960], 3: [1360, 1020], 4: [1360, 1020], 5: [1360, 1020],
  6: [735, 652], 7: [691, 599], 10: [1360, 1020], 11: [765, 1020],
  home: [1360, 906], stage: [1600, 662],
  'aisle-plate': [1360, 906], 'aisle-canopy': [1360, 906], 'aisle-chairs': [1360, 906],
  mandap: [1200, 1600], 'mandap-wide': [1600, 1200],
  dome: [1200, 1600], 'dome-wide': [1600, 1200],
}

// Photos wider than 1000px have an 800px copy in resources/small
export function photo(name) {
  const [width, height] = SIZES[name]
  const src = `/resources/${name}.webp`
  const srcSet = width > 1000 ? `/resources/small/${name}.webp 800w, ${src} ${width}w` : undefined
  return { src, srcSet, width, height }
}
