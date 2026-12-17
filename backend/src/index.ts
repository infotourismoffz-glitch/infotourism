import 'dotenv/config'
import { createApp } from './app.js'
import { connectDatabase } from './config/database.js'

const port = Number(process.env.PORT ?? 4000)
const mongoUri = process.env.MONGO_URI
const clientOrigin = process.env.CLIENT_ORIGIN ?? 'http://localhost:5173'

if (!mongoUri) {
  throw new Error('MONGO_URI must be set before starting the API.')
}

await connectDatabase(mongoUri)
const app = createApp(clientOrigin)
app.listen(port, () => {
  console.log(`Aurel API listening on port ${port}`)
})
