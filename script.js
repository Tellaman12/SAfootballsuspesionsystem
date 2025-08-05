document.addEventListener("DOMContentLoaded", () => {
  // Initialize database
  let database = {
    teams: [],
    players: [],
    matches: [],
    actionHistory: [],
  }

  // DOM Elements
  const tabBtns = document.querySelectorAll(".app-nav li")
  const tabContents = document.querySelectorAll(".tab-content")
  const homeTeamSelect = document.getElementById("homeTeam")
  const awayTeamSelect = document.getElementById("awayTeam")
  const homePlayersDiv = document.getElementById("homePlayers")
  const awayPlayersDiv = document.getElementById("awayPlayers")
  const matchForm = document.getElementById("matchForm")
  const resultsDiv = document.getElementById("eligibilityResults")
  const undoBtn = document.getElementById("undoBtn")
  const addPlayerBtn = document.getElementById("addPlayerBtn")
  const playerFormContainer = document.getElementById("playerFormContainer")
  const playerForm = document.getElementById("playerForm")
  const closeBtn = document.querySelector(".close")
  const teamFilter = document.getElementById("teamFilter")
  const playerSearch = document.getElementById("playerSearch")
  const exportExcelBtn = document.getElementById("exportExcel")
  const exportTeamFilter = document.getElementById("exportTeamFilter")

  // Initialize the app
  initApp()

  // Tab switching
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all tabs
      tabBtns.forEach((b) => b.classList.remove("active"))
      tabContents.forEach((c) => c.classList.remove("active"))

      // Add active class to clicked tab
      const tabId = btn.getAttribute("data-tab")
      btn.classList.add("active")
      document.getElementById(tabId).classList.add("active")

      // Refresh data if needed
      if (tabId === "players") loadPlayers()
      if (tabId === "suspensions") loadSuspensions()
    })
  })

  // Initialize the app
  async function initApp() {
    await loadDatabase()
    loadTeams()
    loadPlayers()
    loadSuspensions()
    setupEventListeners()

    // Set default date to today
    const today = new Date().toISOString().split("T")[0]
    document.getElementById("matchDate").value = today
  }

  // Load database from API or use default data
  async function loadDatabase() {
    try {
      const response = await fetch("/api/teams")
      if (response.ok) {
        database = await response.json()
      } else {
        // Use default data if API is not available
        database = getDefaultDatabase()
      }
    } catch (error) {
      console.log("Using default database data")
      database = getDefaultDatabase()
    }
  }

  // Get default database
  function getDefaultDatabase() {
    return {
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
  }

  // Setup event listeners
  function setupEventListeners() {
    // Team selection changes
    homeTeamSelect.addEventListener("change", () => loadTeamPlayers(homeTeamSelect.value, homePlayersDiv))
    awayTeamSelect.addEventListener("change", () => loadTeamPlayers(awayTeamSelect.value, awayPlayersDiv))

    // Match form submission
    matchForm.addEventListener("submit", handleMatchSubmit)

    // Undo button
    undoBtn.addEventListener("click", handleUndo)

    // Player management
    addPlayerBtn.addEventListener("click", showPlayerForm)
    closeBtn.addEventListener("click", hidePlayerForm)
    window.addEventListener("click", (e) => {
      if (e.target === playerFormContainer) hidePlayerForm()
    })
    playerForm.addEventListener("submit", handlePlayerFormSubmit)

    // Player filtering
    teamFilter.addEventListener("change", () =>
      loadPlayers(teamFilter.value ? Number.parseInt(teamFilter.value) : null),
    )
    playerSearch.addEventListener("input", () => filterPlayers())

    // Export functionality
    exportExcelBtn.addEventListener("click", handleExportExcel)
    exportTeamFilter.addEventListener("change", () =>
      loadSuspensions(exportTeamFilter.value ? Number.parseInt(exportTeamFilter.value) : null),
    )
  }

  // Load teams into dropdowns
  function loadTeams() {
    const teamDropdowns = [
      homeTeamSelect,
      awayTeamSelect,
      teamFilter,
      document.getElementById("playerTeam"),
      exportTeamFilter,
    ]

    teamDropdowns.forEach((dropdown) => {
      if (dropdown) {
        dropdown.innerHTML =
          dropdown.id === "teamFilter" || dropdown.id === "exportTeamFilter"
            ? '<option value="">All Teams</option>'
            : '<option value="">Select Team</option>'

        database.teams.forEach((team) => {
          const option = document.createElement("option")
          option.value = team.id
          option.textContent = team.name
          dropdown.appendChild(option)
        })
      }
    })
  }

  // Load players for a specific team
  async function loadTeamPlayers(teamId, container) {
    if (!teamId) {
      container.innerHTML = ""
      return
    }

    const players = database.players.filter((p) => p.teamId === Number.parseInt(teamId))
    renderPlayerCheckboxes(players, container)
  }

  // Render player checkboxes
  function renderPlayerCheckboxes(players, container) {
    container.innerHTML = ""

    if (players.length === 0) {
      container.innerHTML = '<div class="no-players">No players found for this team</div>'
      return
    }

    players.forEach((player) => {
      const playerCard = document.createElement("div")
      playerCard.className = "player-card"

      const checkbox = document.createElement("input")
      checkbox.type = "checkbox"
      checkbox.id = `player-${player.id}`
      checkbox.value = player.id

      const label = document.createElement("label")
      label.htmlFor = `player-${player.id}`

      const playerName = document.createElement("span")
      playerName.className = "player-name"
      playerName.textContent = player.name

      const cardCount = document.createElement("span")
      cardCount.className = "card-count"
      cardCount.innerHTML = `
                <span class="yellow-card-count"><i class="fas fa-square" style="color: #ffc107;"></i> ${player.yellowCards}</span>
                <span class="red-card-count"><i class="fas fa-square" style="color: #dc3545;"></i> ${player.redCards}</span>
            `

      label.appendChild(playerName)
      label.appendChild(cardCount)

      // Add suspension warning if needed
      if (player.suspendedUntil && new Date(player.suspendedUntil) >= new Date()) {
        const suspendedBadge = document.createElement("span")
        suspendedBadge.className = "suspended-badge"
        suspendedBadge.innerHTML = '<i class="fas fa-ban"></i> Suspended'
        label.appendChild(suspendedBadge)
        playerCard.classList.add("suspended")
      } else if (player.yellowCards >= 3) {
        const warningBadge = document.createElement("span")
        warningBadge.className = "warning-badge"
        warningBadge.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Warning'
        label.appendChild(warningBadge)
        playerCard.classList.add("warning")
      }

      // Card buttons
      const cardButtons = document.createElement("div")
      cardButtons.className = "card-buttons"

      const yellowBtn = document.createElement("button")
      yellowBtn.className = "yellow-card-btn"
      yellowBtn.innerHTML = '<i class="fas fa-square" style="color: #ffc107;"></i>'
      yellowBtn.title = "Add yellow card"
      yellowBtn.type = "button"
      yellowBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        addCardToPlayer(player.id, "yellow")
        loadTeamPlayers(player.teamId, container)
      })

      const redBtn = document.createElement("button")
      redBtn.className = "red-card-btn"
      redBtn.innerHTML = '<i class="fas fa-square" style="color: #dc3545;"></i>'
      redBtn.title = "Add red card"
      redBtn.type = "button"
      redBtn.addEventListener("click", (e) => {
        e.stopPropagation()
        addCardToPlayer(player.id, "red")
        loadTeamPlayers(player.teamId, container)
      })

      cardButtons.appendChild(yellowBtn)
      cardButtons.appendChild(redBtn)

      playerCard.appendChild(checkbox)
      playerCard.appendChild(label)
      playerCard.appendChild(cardButtons)
      container.appendChild(playerCard)
    })
  }

  // Handle match form submission
  async function handleMatchSubmit(e) {
    e.preventDefault()

    const date = document.getElementById("matchDate").value
    if (!date) {
      showAlert("Please select a match date", "error")
      return
    }

    const homeTeamId = homeTeamSelect.value
    const awayTeamId = awayTeamSelect.value

    if (!homeTeamId || !awayTeamId) {
      showAlert("Please select both teams", "error")
      return
    }

    if (homeTeamId === awayTeamId) {
      showAlert("Please select different teams", "error")
      return
    }

    // Get selected players
    const homePlayerCheckboxes = homePlayersDiv.querySelectorAll('input[type="checkbox"]:checked')
    const awayPlayerCheckboxes = awayPlayersDiv.querySelectorAll('input[type="checkbox"]:checked')

    if (homePlayerCheckboxes.length === 0 || awayPlayerCheckboxes.length === 0) {
      showAlert("Please select at least one player for each team", "error")
      return
    }

    const homeTeamSheet = Array.from(homePlayerCheckboxes).map((cb) => Number.parseInt(cb.value))
    const awayTeamSheet = Array.from(awayPlayerCheckboxes).map((cb) => Number.parseInt(cb.value))

    // Check suspensions for both teams
    const homeResults = await checkSuspensions(homeTeamSheet, date)
    const awayResults = await checkSuspensions(awayTeamSheet, date)

    // Display results
    displayEligibilityResults(homeResults, awayResults)
  }

  // Check player suspensions
  function checkSuspensions(teamSheet, date) {
    return teamSheet
      .map((playerId) => {
        const player = database.players.find((p) => p.id === playerId)
        if (!player) return null

        let status = "Eligible"
        let warning = ""

        // Check red card suspension
        if (player.redCards > 0) {
          status = "Suspended"
          warning = "Red card suspension"
        }

        // Check yellow card accumulation
        else if (player.yellowCards >= 4) {
          status = "Suspended"
          warning = "Yellow card accumulation (4+ cards)"
        }

        // Check if currently suspended
        else if (player.suspendedUntil && new Date(player.suspendedUntil) >= new Date(date)) {
          status = "Suspended"
          warning = "Active suspension until " + formatDate(player.suspendedUntil)
        } else if (player.yellowCards === 3) {
          warning = "Warning: Next yellow card will result in suspension"
        }

        return {
          player,
          status,
          warning,
        }
      })
      .filter((result) => result !== null)
  }

  // Display eligibility results
  function displayEligibilityResults(homeResults, awayResults) {
    resultsDiv.innerHTML = ""
    undoBtn.style.display = database.actionHistory.length > 0 ? "flex" : "none"

    const homeTeamName = homeTeamSelect.options[homeTeamSelect.selectedIndex].text
    const awayTeamName = awayTeamSelect.options[awayTeamSelect.selectedIndex].text

    // Home team results
    const homeHeader = document.createElement("div")
    homeHeader.className = "results-header"
    homeHeader.innerHTML = `<i class="fas fa-home"></i> ${homeTeamName}`
    resultsDiv.appendChild(homeHeader)

    if (homeResults.length === 0) {
      resultsDiv.appendChild(createNoResultsMessage())
    } else {
      homeResults.forEach((result) => {
        resultsDiv.appendChild(createPlayerStatusCard(result))
      })
    }

    // Away team results
    const awayHeader = document.createElement("div")
    awayHeader.className = "results-header"
    awayHeader.innerHTML = `<i class="fas fa-plane"></i> ${awayTeamName}`
    resultsDiv.appendChild(awayHeader)

    if (awayResults.length === 0) {
      resultsDiv.appendChild(createNoResultsMessage())
    } else {
      awayResults.forEach((result) => {
        resultsDiv.appendChild(createPlayerStatusCard(result))
      })
    }
  }

  // Create player status card
  function createPlayerStatusCard(result) {
    const card = document.createElement("div")
    card.className = `player-status ${result.status.toLowerCase()}`

    const playerInfo = document.createElement("div")
    playerInfo.className = "player-info"

    const playerName = document.createElement("span")
    playerName.className = "player-name"
    playerName.textContent = result.player.name

    const statusBadge = document.createElement("span")
    statusBadge.className = "status-badge"
    statusBadge.textContent = result.status

    playerInfo.appendChild(playerName)
    playerInfo.appendChild(statusBadge)
    card.appendChild(playerInfo)

    if (result.warning) {
      const warningDiv = document.createElement("div")
      warningDiv.className = "warning-message"
      warningDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${result.warning}`
      card.appendChild(warningDiv)
    }

    return card
  }

  // Create no results message
  function createNoResultsMessage() {
    const msg = document.createElement("div")
    msg.className = "no-results"
    msg.textContent = "No players to display"
    return msg
  }

  // Add card to player
  function addCardToPlayer(playerId, cardType) {
    const player = database.players.find((p) => p.id === playerId)
    if (!player) return

    if (cardType === "yellow") {
      player.yellowCards += 1
      if (player.yellowCards >= 4) {
        const nextWeek = new Date()
        nextWeek.setDate(nextWeek.getDate() + 7)
        player.suspendedUntil = nextWeek.toISOString().split("T")[0]
      }
    } else if (cardType === "red") {
      player.redCards += 1
      const nextWeek = new Date()
      nextWeek.setDate(nextWeek.getDate() + 7)
      player.suspendedUntil = nextWeek.toISOString().split("T")[0]
    }

    // Record action for undo
    database.actionHistory.push({
      type: "addCard",
      playerId,
      cardType,
      timestamp: new Date().toISOString(),
    })

    // Show undo button
    undoBtn.style.display = "flex"

    showAlert(`${cardType === "yellow" ? "Yellow" : "Red"} card added to ${player.name}`, "success")
  }

  // Handle undo action
  function handleUndo() {
    if (database.actionHistory.length === 0) return

    const lastAction = database.actionHistory.pop()

    if (lastAction.type === "addCard") {
      const player = database.players.find((p) => p.id === lastAction.playerId)
      if (player) {
        if (lastAction.cardType === "yellow") {
          player.yellowCards = Math.max(0, player.yellowCards - 1)
          if (player.yellowCards < 4 && !player.redCards) {
            player.suspendedUntil = null
          }
        } else if (lastAction.cardType === "red") {
          player.redCards = Math.max(0, player.redCards - 1)
          if (player.redCards === 0 && player.yellowCards < 4) {
            player.suspendedUntil = null
          }
        }

        showAlert(`Card action reversed for ${player.name}`, "success")
      }
    }

    // Refresh views
    if (homeTeamSelect.value) loadTeamPlayers(homeTeamSelect.value, homePlayersDiv)
    if (awayTeamSelect.value) loadTeamPlayers(awayTeamSelect.value, awayPlayersDiv)
    loadPlayers()
    loadSuspensions()

    // Hide undo button if no more actions
    undoBtn.style.display = database.actionHistory.length > 0 ? "flex" : "none"
  }

  // Load players with filtering
  function loadPlayers(teamId = null) {
    let players = [...database.players]

    // Filter by team if specified
    if (teamId) {
      players = players.filter((p) => p.teamId === Number.parseInt(teamId))
    }

    // Apply search filter
    const searchTerm = playerSearch.value.toLowerCase()
    if (searchTerm) {
      players = players.filter((p) => p.name.toLowerCase().includes(searchTerm))
    }

    renderPlayersTable(players)
  }

  // Filter players based on search input
  function filterPlayers() {
    loadPlayers(teamFilter.value ? Number.parseInt(teamFilter.value) : null)
  }

  // Render players table
  function renderPlayersTable(players) {
    const tableBody = document.querySelector("#playersTable tbody")
    tableBody.innerHTML = ""

    if (players.length === 0) {
      tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="no-data">No players found</td>
                </tr>
            `
      return
    }

    players.forEach((player) => {
      const team = database.teams.find((t) => t.id === player.teamId)
      const teamName = team ? team.name : "Unknown"

      let status = "Active"
      let statusClass = ""
      if (player.suspendedUntil && new Date(player.suspendedUntil) >= new Date()) {
        status = `Suspended until ${formatDate(player.suspendedUntil)}`
        statusClass = "suspended"
      } else if (player.redCards > 0) {
        status = "Suspended (red card)"
        statusClass = "suspended"
      } else if (player.yellowCards >= 4) {
        status = "Suspended (yellow cards)"
        statusClass = "suspended"
      } else if (player.yellowCards >= 3) {
        status = "Warning: Near suspension"
        statusClass = "warning"
      }

      const row = document.createElement("tr")
      row.innerHTML = `
                <td>${player.name}</td>
                <td>${teamName}</td>
                <td class="${player.yellowCards >= 4 ? "warning-cell" : ""}">${player.yellowCards}</td>
                <td class="${player.redCards > 0 ? "danger-cell" : ""}">${player.redCards}</td>
                <td class="${statusClass}">${status}</td>
                <td class="actions">
                    <button class="action-btn edit-btn" data-id="${player.id}" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete-btn" data-id="${player.id}" title="Delete">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `

      tableBody.appendChild(row)
    })

    // Add event listeners to action buttons
    document.querySelectorAll(".edit-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const playerId = Number.parseInt(btn.getAttribute("data-id"))
        editPlayer(playerId)
      })
    })

    document.querySelectorAll(".delete-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const playerId = Number.parseInt(btn.getAttribute("data-id"))
        deletePlayer(playerId)
      })
    })
  }

  // Show player form
  function showPlayerForm() {
    document.getElementById("playerId").value = ""
    document.getElementById("playerName").value = ""
    document.getElementById("playerTeam").value = ""
    document.getElementById("yellowCards").value = "0"
    document.getElementById("redCards").value = "0"
    document.getElementById("suspendedUntil").value = ""
    playerFormContainer.style.display = "block"
  }

  // Hide player form
  function hidePlayerForm() {
    playerFormContainer.style.display = "none"
  }

  // Edit player
  function editPlayer(playerId) {
    const player = database.players.find((p) => p.id === playerId)
    if (!player) return

    document.getElementById("playerId").value = player.id
    document.getElementById("playerName").value = player.name
    document.getElementById("playerTeam").value = player.teamId
    document.getElementById("yellowCards").value = player.yellowCards
    document.getElementById("redCards").value = player.redCards
    document.getElementById("suspendedUntil").value = player.suspendedUntil || ""

    playerFormContainer.style.display = "block"
  }

  // Handle player form submission
  function handlePlayerFormSubmit(e) {
    e.preventDefault()

    const playerData = {
      name: document.getElementById("playerName").value.trim(),
      teamId: Number.parseInt(document.getElementById("playerTeam").value),
      yellowCards: Number.parseInt(document.getElementById("yellowCards").value),
      redCards: Number.parseInt(document.getElementById("redCards").value),
      suspendedUntil: document.getElementById("suspendedUntil").value || null,
    }

    if (!playerData.name) {
      showAlert("Please enter player name", "error")
      return
    }

    if (isNaN(playerData.teamId)) {
      showAlert("Please select a team", "error")
      return
    }

    const playerId = document.getElementById("playerId").value

    try {
      if (playerId) {
        // Update existing player
        const index = database.players.findIndex((p) => p.id === Number.parseInt(playerId))
        if (index !== -1) {
          database.players[index] = { ...database.players[index], ...playerData }
          showAlert("Player updated successfully", "success")
        }
      } else {
        // Add new player
        const newId = database.players.length > 0 ? Math.max(...database.players.map((p) => p.id)) + 1 : 1
        database.players.push({ id: newId, ...playerData })
        showAlert("Player added successfully", "success")
      }

      hidePlayerForm()
      loadPlayers(teamFilter.value ? Number.parseInt(teamFilter.value) : null)
      loadSuspensions()

      // Refresh team players if needed
      if (homeTeamSelect.value == playerData.teamId) {
        loadTeamPlayers(homeTeamSelect.value, homePlayersDiv)
      }
      if (awayTeamSelect.value == playerData.teamId) {
        loadTeamPlayers(awayTeamSelect.value, awayPlayersDiv)
      }
    } catch (error) {
      showAlert("Error saving player: " + error.message, "error")
    }
  }

  // Delete player
  function deletePlayer(playerId) {
    if (!confirm("Are you sure you want to delete this player?")) return

    const index = database.players.findIndex((p) => p.id === playerId)
    if (index !== -1) {
      const playerName = database.players[index].name
      database.players.splice(index, 1)
      showAlert(`Player ${playerName} deleted`, "success")
      loadPlayers(teamFilter.value ? Number.parseInt(teamFilter.value) : null)
      loadSuspensions()

      // Refresh team players if needed
      if (homeTeamSelect.value) loadTeamPlayers(homeTeamSelect.value, homePlayersDiv)
      if (awayTeamSelect.value) loadTeamPlayers(awayTeamSelect.value, awayPlayersDiv)
    }
  }

  // Load suspensions
  function loadSuspensions(teamId = null) {
    const today = new Date().toISOString().split("T")[0]
    let suspendedPlayers = database.players.filter((player) => {
      return (player.suspendedUntil && player.suspendedUntil >= today) || player.redCards > 0 || player.yellowCards >= 4
    })

    // Filter by team if specified
    if (teamId) {
      suspendedPlayers = suspendedPlayers.filter((p) => p.teamId === Number.parseInt(teamId))
    }

    renderSuspensionsTable(suspendedPlayers)
  }

  // Render suspensions table
  function renderSuspensionsTable(players) {
    const tableBody = document.querySelector("#suspensionsTable tbody")
    tableBody.innerHTML = ""

    if (players.length === 0) {
      tableBody.innerHTML = `
                <tr>
                    <td colspan="6" class="no-data">No suspended players found</td>
                </tr>
            `
      return
    }

    players.forEach((player) => {
      const team = database.teams.find((t) => t.id === player.teamId)
      const teamName = team ? team.name : "Unknown"

      let reason = ""
      if (player.redCards > 0) reason = "Red card"
      else if (player.yellowCards >= 4) reason = "Yellow card accumulation"
      else if (player.suspendedUntil) reason = "Suspended until " + formatDate(player.suspendedUntil)

      const row = document.createElement("tr")
      row.innerHTML = `
                <td>${player.name}</td>
                <td>${teamName}</td>
                <td class="${player.yellowCards >= 4 ? "warning-cell" : ""}">${player.yellowCards}</td>
                <td class="${player.redCards > 0 ? "danger-cell" : ""}">${player.redCards}</td>
                <td>${player.suspendedUntil ? formatDate(player.suspendedUntil) : "N/A"}</td>
                <td>${reason}</td>
            `

      tableBody.appendChild(row)
    })
  }

  // Handle Excel export
  function handleExportExcel() {
    const teamId = exportTeamFilter.value ? Number.parseInt(exportTeamFilter.value) : null
    exportToExcel(teamId)
  }

  // Export to Excel
  function exportToExcel(teamId = null) {
    const today = new Date().toISOString().split("T")[0]
    let suspendedPlayers = database.players.filter((player) => {
      return (player.suspendedUntil && player.suspendedUntil >= today) || player.redCards > 0 || player.yellowCards >= 4
    })

    // Filter by team if specified
    if (teamId) {
      suspendedPlayers = suspendedPlayers.filter((p) => p.teamId === Number.parseInt(teamId))
    }

    // Create CSV content
    let csvContent = "Name,Team,Yellow Cards,Red Cards,Suspended Until,Reason\n"

    suspendedPlayers.forEach((player) => {
      const team = database.teams.find((t) => t.id === player.teamId)
      const teamName = team ? team.name : "Unknown"

      let reason = ""
      if (player.redCards > 0) reason = "Red card"
      else if (player.yellowCards >= 4) reason = "Yellow card accumulation"
      else if (player.suspendedUntil) reason = "Suspended until " + formatDate(player.suspendedUntil)

      csvContent += `"${player.name}","${teamName}",${player.yellowCards},${player.redCards},"${player.suspendedUntil || ""}","${reason}"\n`
    })

    // Create download link
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.setAttribute("href", url)
    link.setAttribute("download", teamId ? `suspended_players_team_${teamId}.csv` : "all_suspended_players.csv")
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    showAlert("Export completed successfully", "success")
  }

  // Format date for display
  function formatDate(dateString) {
    if (!dateString) return ""
    const date = new Date(dateString)
    return date.toLocaleDateString("en-ZA", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  // Show alert message
  function showAlert(message, type) {
    const alertDiv = document.createElement("div")
    alertDiv.className = `alert alert-${type}`
    alertDiv.innerHTML = `
            <span>${message}</span>
            <button class="close-alert">&times;</button>
        `

    document.body.appendChild(alertDiv)

    // Auto-remove after 5 seconds
    setTimeout(() => {
      alertDiv.classList.add("fade-out")
      setTimeout(() => {
        if (alertDiv.parentNode) {
          alertDiv.remove()
        }
      }, 300)
    }, 5000)

    // Close button
    alertDiv.querySelector(".close-alert").addEventListener("click", () => {
      alertDiv.classList.add("fade-out")
      setTimeout(() => {
        if (alertDiv.parentNode) {
          alertDiv.remove()
        }
      }, 300)
    })
  }
})
