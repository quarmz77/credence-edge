#!/usr/bin/env node
/**
 * Environment variable checker.
 * Runs before npm run dev to warn about missing env vars.
 *
 * Add to package.json:
 *   "predev": "node scripts/checkEnv.js"
 */

const REQUIRED = [
  'VITE_API_BASE_URL',
  'VITE_PAYSTACK_PUBLIC_KEY',
  'VITE_FLUTTERWAVE_PUBLIC_KEY',
]

const OPTIONAL = [
  'VITE_APP_NAME',
  'VITE_CERTIFICATE_PRICE',
  'VITE_GOOGLE_CLIENT_ID',
]

require('dotenv').config({ path: '.env.local' })
require('dotenv').config({ path: '.env' })

let hasErrors = false

console.log('\n🔍  Credify — Environment Check\n')

REQUIRED.forEach(key => {
  if (!process.env[key]) {
    console.error(`  ❌  MISSING (required): ${key}`)
    hasErrors = true
  } else {
    const val = process.env[key]
    const display = val.length > 20 ? val.slice(0, 10) + '***' : val
    console.log(`  ✅  ${key} = ${display}`)
  }
})

OPTIONAL.forEach(key => {
  if (!process.env[key]) {
    console.warn(`  ⚠️   MISSING (optional): ${key}`)
  } else {
    console.log(`  ✅  ${key} = ${process.env[key]}`)
  }
})

console.log('')

if (hasErrors) {
  console.error('❌  Some required environment variables are missing.')
  console.error('   Copy .env to .env.local and fill in the values.\n')
  process.exit(1)
} else {
  console.log('✅  All required environment variables are set.\n')
}
