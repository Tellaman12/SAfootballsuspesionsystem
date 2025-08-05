const express = require("express")
const path = require("path")
const fs = require("fs")
const app = express()
const port = process.env.PORT || 3000

// Middleware
app.use(express.static(path.join(__dirname, "public")))
app.use(express.json())

// Database file path
const DB_PATH = path.join(__dirname, "database.json")

// Initialize database if it doesn't exist
function initializeDatabase() {
  if (!fs.existsSync(DB_PATH)) {
    const defaultData = {
      teams: [
        { id: 1, name: "Mamelodi Sundowns" },
        { id: 2, name: "Orlando Pirates" },
        { id: 3, name: "Kaizer Chiefs" },
        { id: 4, name: "SuperSport United" },
        { id: 5, name: "Stellenbosch FC" },
        { id: 6, name: "Cape Town City FC" },
        { id: 7, name: "TS Galaxy" },
        { id: 8, name: "Sekhukhune United" },
        { id: 9, name: "Richards Bay FC" },
        { id: 10, name: "Chippa United" },
        { id: 11, name: "Golden Arrows" },
        { id: 12, name: "AmaZulu FC" },
        { id: 13, name: "Moroka Swallows" },
        { id: 14, name: "Polokwane City" },
        { id: 15, name: "Royal AM" },
        { id: 16, name: "Cape Town Spurs" },
      ],
      players: [
        { id: 1, name: "Ronwen Williams", teamId: 1, yellowCards: 1, redCards: 0, suspendedUntil: null },
        { id: 2, name: "Themba Zwane", teamId: 1, yellowCards: 3, redCards: 0, suspendedUntil: null },
        { id: 3, name: "Peter Shalulile", teamId: 1, yellowCards: 2, redCards: 0, suspendedUntil: null },
        { id: 4, name: "Innocent Maela", teamId: 2, yellowCards: 4, redCards: 0, suspendedUntil: "2025-08-15" },
        { id: 5, name: "Monnapule Saleng", teamId: 2, yellowCards: 1, redCards: 1, suspendedUntil: "2025-08-10" },
        { id: 6, name: "Evidence Makgopa", teamId: 2, yellowCards: 0, redCards: 0, suspendedUntil: null },
        { id: 7, name: "Itumeleng Khune", teamId: 3, yellowCards: 0, redCards: 0, suspendedUntil: null },
        { id: 8, name: "Keagan Dolly", teamId: 3, yellowCards: 2, redCards: 0, suspendedUntil: null },
        { id: 9, name: "Ashley du Preez", teamId: 3, yellowCards: 3, redCards: 0, suspendedUntil: null },
        { id: 10, name: "Bradley Grobler", teamId: 4, yellowCards: 2, redCards: 0, suspendedUntil: null },
        { id: 11, name: "Iqraam Rayners", teamId: 5, yellowCards: 4, redCards: 0, suspendedUntil: "2025-08-12" },
        { id: 12, name: "Khanyisa Mayo", teamId: 6, yellowCards: 1, redCards: 0, suspendedUntil: null },
        { id: 13, name: "Bernard Parker", teamId: 7, yellowCards: 3, redCards: 0, suspendedUntil: null },
        { id: 14, name: "Chibuike Ohizu", teamId: 8, yellowCards: 2, redCards: 1, suspendedUntil: "2025-08-08" },
        { id: 15, name: "Sanele Barns", teamId: 9, yellowCards: 0, redCards: 0, suspendedUntil: null },
        { id: 16, name: "Elmo Kambindu", teamId: 10, yellowCards: 1, redCards: 0, suspendedUntil: null },
        { id: 17, name: "Pule Mmodi", teamId: 11, yellowCards: 3, redCards: 0, suspendedUntil: null },
        { id: 18, name: "Gabadinho Mhango", teamId: 12, yellowCards: 2, redCards: 0, suspendedUntil: null },
        { id: 19, name: "Andile Jali", teamId: 13, yellowCards: 4, redCards: 0, suspendedUntil: "2025-08-18" },
        { id: 20, name: "Bonginkosi Makanya", teamId: 14, yellowCards: 1, redCards: 0, suspendedUntil: null },
        { id: 21, name: "Shaune Mogaila", teamId: 15, yellowCards: 2, redCards: 0, suspendedUntil: null },
        { id: 22, name: "Ashley Cupido", teamId: 16, yellowCards: 3, redCards: 0, suspendedUntil: null },
      ],
      matches: [],
      actionHistory: [],
    }

    fs.writeFileSync(DB_PATH, JSON.stringify(defaultData, null, 2))
  }
}

// Helper functions
function readData() {
  try {
    const rawData = fs.readFileSync(DB_PATH, "utf8")
    return JSON.parse(rawData)
  } catch (error) {
    console.error("Error reading database:", error)
    return null
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2))
    return true
  } catch (error) {
    console.error("Error writing database:", error)
    return false
  }
}

// API Routes
app.get("/api/teams", (req, res) => {
  try {
    const data = readData()
    if (data) {
      res.json(data)
    } else {
      res.status(500).json({ error: "Failed to read database" })
    }
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

app.get("/api/players", (req, res) => {
  try {
    const data = readData()
    if (data) {
      res.json(data.players)
    } else {
      res.status(500).json({ error: "Failed to read database" })
    }
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

app.post("/api/players", (req, res) => {
  try {
    const data = readData()
    if (!data) {
      return res.status(500).json({ error: "Failed to read database" })
    }

    const newPlayer = req.body
    newPlayer.id = Math.max(...data.players.map((p) => p.id), 0) + 1
    data.players.push(newPlayer)

    if (writeData(data)) {
      res.json(newPlayer)
    } else {
      res.status(500).json({ error: "Failed to save player" })
    }
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

app.put("/api/players/:id", (req, res) => {
  try {
    const data = readData()
    if (!data) {
      return res.status(500).json({ error: "Failed to read database" })
    }

    const playerId = Number.parseInt(req.params.id)
    const index = data.players.findIndex((p) => p.id === playerId)

    if (index === -1) {
      return res.status(404).json({ error: "Player not found" })
    }

    data.players[index] = { ...data.players[index], ...req.body }

    if (writeData(data)) {
      res.json(data.players[index])
    } else {
      res.status(500).json({ error: "Failed to update player" })
    }
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

app.delete("/api/players/:id", (req, res) => {
  try {
    const data = readData()
    if (!data) {
      return res.status(500).json({ error: "Failed to read database" })
    }

    const playerId = Number.parseInt(req.params.id)
    const index = data.players.findIndex((p) => p.id === playerId)

    if (index === -1) {
      return res.status(404).json({ error: "Player not found" })
    }

    const deletedPlayer = data.players.splice(index, 1)[0]

    if (writeData(data)) {
      res.json(deletedPlayer)
    } else {
      res.status(500).json({ error: "Failed to delete player" })
    }
  } catch (error) {
    res.status(500).json({ error: "Server error" })
  }
})

// Serve the main page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

// Initialize database and start server
initializeDatabase()

app.listen(port, () => {
  console.log(`PSL Suspension Tracker running at http://localhost:${port}`)
  console.log("Press Ctrl+C to stop the server")
})

module.exports = app
