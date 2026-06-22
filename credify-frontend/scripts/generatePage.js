#!/usr/bin/env node
/**
 * Page generator script.
 * Usage: node scripts/generatePage.js PageName [section]
 *
 * Sections: public | auth | dashboard | company | admin
 *
 * Example:
 *   node scripts/generatePage.js Settings dashboard
 *   → creates src/pages/dashboard/Settings.jsx
 */

const fs   = require('fs')
const path = require('path')

const [, , name, section = 'public'] = process.argv

if (!name) {
  console.error('❌  Usage: node scripts/generatePage.js PageName [section]')
  process.exit(1)
}

const validSections = ['public', 'auth', 'dashboard', 'company', 'admin']
if (!validSections.includes(section)) {
  console.error(`❌  Invalid section. Choose from: ${validSections.join(', ')}`)
  process.exit(1)
}

const dir      = path.join(__dirname, '..', 'src', 'pages', section)
const filePath = path.join(dir, `${name}.jsx`)

if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

if (fs.existsSync(filePath)) {
  console.error(`❌  ${filePath} already exists.`)
  process.exit(1)
}

const isDashboard = ['dashboard', 'company', 'admin'].includes(section)

const template = `${isDashboard ? "import { useNavigate } from 'react-router-dom'" : "import { useNavigate } from 'react-router-dom'"}

const ${name} = () => {
  const nav = useNavigate()

  return (
    <div${isDashboard ? " className=\"animate-fade-up\"" : ""}>
      ${isDashboard
        ? `<div className="dash-header">
        <h1>${name}</h1>
        <p>Manage your ${name.toLowerCase()}.</p>
      </div>

      {/* TODO: Add content */}`
        : `<div style={{ maxWidth: 1100, margin: '0 auto', padding: '56px 40px' }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>${name}</h1>
        <p style={{ color: '#4a6080', fontSize: 15 }}>Page description.</p>
        {/* TODO: Add content */}
      </div>`}
    </div>
  )
}

export default ${name}
`

fs.writeFileSync(filePath, template)
console.log(`✅  Created: src/pages/${section}/${name}.jsx`)
console.log(`⚡  Remember to add this route in src/routes/AppRoutes.jsx`)
