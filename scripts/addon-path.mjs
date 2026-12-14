// Where the scripts read the addon from: the toolkit's folder next to this one (../rpg-toolkit), or the CHRONICLENODE_ADDON environment variable.
// Never write a full path of your own computer in this repository: it is public, and scripts/check-paths.mjs fails on one.
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')

export const ADDON = (process.env.CHRONICLENODE_ADDON ?? path.join(ROOT, '..', 'rpg-toolkit', 'addons', 'chroniclenode')).split(path.sep).join('/')
