const express = require("express")
const app = express()
const cors = require("cors")

app.use(express.json())
app.use(cors())

let persons = [
     { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]


app.get("/api/persons",(request,response)=> {
    response.json(persons)
})

app.get("/info", (req, res) => {
  const now = new Date()
  res.send(`
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${now}</p>
  `)
})

app.delete("/api/persons/:id", (req, res) => {
  const id = req.params.id
  persons = persons.filter(p => p.id !== id)
  res.status(204).end()
})

app.post('/api/persons',(request,response)=>{
    // const random = Math.floor(Math.random() *100)
    const body = request.body
    const name = body.name
    const phone = body.number

    if(!body || !name || !phone){
        return response.status(400).json({
            error:"Content Missing"
        })
    }

    const person = {
        id:Math.floor(Math.random() *100),
        name:body.name,
        number:body.number
    }
    persons = persons.concat(person)
    response.json(person)
})

const PORT = 3001 || process.env.PORT

app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`)
})
