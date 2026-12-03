import { createApp } from './app.js'
import { pool } from './db.js'

const port = Number(process.env.PORT ?? 4000)

await pool.query('select 1')

createApp().listen(port, () => {
  console.log(`api listening on :${port}`)
})
