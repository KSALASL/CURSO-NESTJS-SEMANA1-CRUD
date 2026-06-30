import express from "express"
import cors from "cors";

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())
app.use(express.static("public"))

app.get("/saludo", (req, res) => {
    res.send("Hola, mundo!")
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo.....en el puerto: ${PORT}`)
})
