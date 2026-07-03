import 'dotenv/config'
import { app, connectDatabase } from './app.js'

const PORT = process.env.PORT || 5050

connectDatabase()
  .catch((error) => {
    console.warn(`MongoDB unavailable, using fallback data: ${error.message}`)
  })
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`API server running on http://localhost:${PORT}`)
    })
  })
