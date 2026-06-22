#!/usr/bin/env node
/**
 * Component generator script.
 * Usage: node scripts/generateComponent.js ComponentName [folder]
 *
 * Example:
 *   node scripts/generateComponent.js ProjectFilter project
 *   → creates src/components/project/ProjectFilter.jsx
 */

const fs   = require('fs')
const path = require('path')

const [, , name, folder = 'common'] = process.argv

if (!name) {
  console.error('❌  Usage: node scripts/generateComponent.js ComponentName [folder]')
  process.exit(1)
}

const dir      = path.join(__dirname, '..', 'src', 'components', folder)
const filePath = path.join(dir, `${name}.jsx`)

if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true })
}

if (fs.existsSync(filePath)) {
  console.error(`❌  ${filePath} already exists.`)
  process.exit(1)
}

const template = `/**
 * ${name} component.
 *
 * Usage:
 *   <${name} />
 */
const ${name} = () => {
  return (
    <div>
      {/* ${name} */}
    </div>
  )
}

export default ${name}
`

fs.writeFileSync(filePath, template)
console.log(`✅  Created: src/components/${folder}/${name}.jsx`)
