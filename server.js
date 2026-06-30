import express from "express"
import cors from "cors";

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())
app.use(express.static("public"))

let tareas = [
    {id: 1, titulo: "Titulo tatera 1", completada: false},
    {id: 2, titulo: "Titulo tatera 2", completada: false},
    {id: 3, titulo: "Titulo tatera 3", completada: false}
]

app.get("/tareas", (req, res) => {
    res.json(tareas)
})

app.get("/tarea/:id", (req, res) => {
    const id = Number(req.params.id)   

    const tarea = tareas.find(t => t.id === id)    

    if (!tarea) {
        res.send(`La tarea No. ${id} no existe`)
    }
    res.json(tarea)
})



app.listen(PORT, () => {
    console.log(`Servidor corriendo.....en el puerto: ${PORT}`)
})
