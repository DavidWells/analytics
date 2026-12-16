const assert = require('node:assert/strict')

async function checkExports() {
  assert.equal(typeof require('@analytics/core').Analytics, 'function')
  assert.equal(typeof require('@analytics/core/client').Analytics, 'function')
  assert.equal(typeof (await import('@analytics/core')).Analytics, 'function')
  assert.equal(typeof (await import('@analytics/core/client')).Analytics, 'function')
}

checkExports().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
