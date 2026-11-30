import { spawnSync } from 'node:child_process'
import { appendFileSync } from 'node:fs'

const build = spawnSync(process.execPath, ['node_modules/@nuxt/cli/bin/nuxi.mjs', 'build'], {
  stdio: 'inherit',
  env: { ...process.env, NITRO_PRESET: 'cloudflare_module' },
})
if (build.error) throw build.error
if (build.status !== 0) process.exit(build.status ?? 1)
appendFileSync('.output/public/_headers', '\n/*\n  X-Robots-Tag: noindex, nofollow\n')
