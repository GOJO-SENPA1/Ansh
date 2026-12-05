import fs from 'node:fs'
import path from 'node:path'
import { render } from '../.ssr/entry-server.js'

const file = path.resolve('dist/index.html')
const app = render()
let html = fs.readFileSync(file, 'utf8')

if (!html.includes('<div id="root"></div>')) {
  throw new Error('Prerender marker <div id="root"></div> not found in dist/index.html')
}

html = html.replace('<div id="root"></div>', () => `<div id="root">${app}</div>`)
fs.writeFileSync(file, html)

console.log(`Prerendered ${app.length.toLocaleString()} bytes into dist/index.html`)
