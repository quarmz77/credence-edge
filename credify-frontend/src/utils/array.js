/**
 * Array utility helpers used across the app.
 */

/**
 * Group an array of objects by a key.
 * @param {Array}  arr
 * @param {string} key
 * @returns {Object}
 *
 * groupBy(projects, 'skill')
 * → { Marketing: [...], IT: [...], Design: [...] }
 */
export const groupBy = (arr = [], key) =>
  arr.reduce((acc, item) => {
    const group = item[key] ?? 'Other'
    if (!acc[group]) acc[group] = []
    acc[group].push(item)
    return acc
  }, {})

/**
 * Sort an array of objects by a key (asc or desc).
 * @param {Array}  arr
 * @param {string} key
 * @param {'asc'|'desc'} [order]
 * @returns {Array}
 */
export const sortBy = (arr = [], key, order = 'asc') =>
  [...arr].sort((a, b) => {
    if (a[key] < b[key]) return order === 'asc' ? -1 :  1
    if (a[key] > b[key]) return order === 'asc' ?  1 : -1
    return 0
  })

/**
 * Remove duplicate objects from an array by a key.
 * @param {Array}  arr
 * @param {string} key
 * @returns {Array}
 */
export const uniqueBy = (arr = [], key) => {
  const seen = new Set()
  return arr.filter(item => {
    const val = item[key]
    if (seen.has(val)) return false
    seen.add(val)
    return true
  })
}

/**
 * Chunk an array into groups of N.
 * @param {Array}  arr
 * @param {number} size
 * @returns {Array[]}
 *
 * chunk([1,2,3,4,5], 2) → [[1,2],[3,4],[5]]
 */
export const chunk = (arr = [], size = 1) => {
  const result = []
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size))
  }
  return result
}

/**
 * Flatten a nested array one level deep.
 * @param {Array} arr
 * @returns {Array}
 */
export const flatten = (arr = []) => [].concat(...arr)

/**
 * Return the last N items of an array.
 * @param {Array}  arr
 * @param {number} n
 * @returns {Array}
 */
export const last = (arr = [], n = 1) => arr.slice(-n)

/**
 * Move an item from one index to another (immutable).
 * Useful for drag-and-drop reordering.
 * @param {Array}  arr
 * @param {number} from
 * @param {number} to
 * @returns {Array}
 */
export const move = (arr = [], from, to) => {
  const result = [...arr]
  const [item] = result.splice(from, 1)
  result.splice(to, 0, item)
  return result
}

/**
 * Count occurrences of each value of a key in an array.
 * @param {Array}  arr
 * @param {string} key
 * @returns {Object}
 *
 * countBy(badges, 'rating') → { green: 5, yellow: 2, red: 1 }
 */
export const countBy = (arr = [], key) =>
  arr.reduce((acc, item) => {
    const val = item[key] ?? 'unknown'
    acc[val] = (acc[val] || 0) + 1
    return acc
  }, {})

/**
 * Filter an array of objects by a search query across multiple keys.
 * @param {Array}    arr
 * @param {string}   query
 * @param {string[]} keys
 * @returns {Array}
 */
export const filterByQuery = (arr = [], query = '', keys = []) => {
  const q = query.toLowerCase().trim()
  if (!q) return arr
  return arr.filter(item =>
    keys.some(key =>
      String(item[key] ?? '').toLowerCase().includes(q)
    )
  )
}

/**
 * Toggle an item in an array — add if absent, remove if present.
 * @param {Array} arr
 * @param {*}     item
 * @returns {Array}
 */
export const toggle = (arr = [], item) =>
  arr.includes(item)
    ? arr.filter(i => i !== item)
    : [...arr, item]

/**
 * Sum a numeric key across an array of objects.
 * @param {Array}  arr
 * @param {string} key
 * @returns {number}
 */
export const sumBy = (arr = [], key) =>
  arr.reduce((total, item) => total + (Number(item[key]) || 0), 0)
