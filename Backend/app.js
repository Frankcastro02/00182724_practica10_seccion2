import express from "express"
import cors from "cors"
import bodyParser from "body-parser"
import jwt from "jsonwebtoken"

import userRoutes from "./routes/user.routes.js"
import verifyToken from "./middlewares/verifyToken.js"
import { PORT, JWT_SECRET } from "./keys.js"

const app = express()

app.use(cors())
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Bienvenido a la API de usuarios ")
})

app.post("/signin", async (req, res) => {
  const { email, password } = req.body

  try {
    const user = {
      id: 1,
      name: "Demo User",
      email,
    }

    const token = jwt.sign(user, JWT_SECRET, { expiresIn: '1h' })

    res.status(200).json({ token })
  } catch (err) {
    res.status(500).json({ message: "Error en el servidor", error: err.message })
  }
})

app.get("/protected", verifyToken, (req, res) => {
  res.json({
    message: "¡Has accedido a la ruta protegida!",
    user: req.user,
  })
})


app.use("/", userRoutes)




app.listen(PORT, () =>
  console.log(` Server running at http://localhost:${PORT}`)
)
