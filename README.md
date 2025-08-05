# PSL Suspension Tracker

A comprehensive web application for tracking player suspensions and eligibility in the Premier Soccer League (PSL).

## Features

- **Team Sheet Management**: Select teams and players for match eligibility checking
- **Player Management**: Add, edit, and delete players with their card records
- **Suspension Tracking**: Monitor yellow and red card accumulations
- **Eligibility Checking**: Verify player eligibility for upcoming matches
- **Export Functionality**: Export suspension data to CSV format
- **Undo System**: Reverse recent card additions
- **Responsive Design**: Works on desktop and mobile devices

## Installation

1. **Clone or download the project files**

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Start the server**:
   \`\`\`bash
   npm start
   \`\`\`
   
   Or for development with auto-restart:
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser** and navigate to:
   \`\`\`
   http://localhost:3000
   \`\`\`

## Usage

### Team Sheet Tab
- Select match date
- Choose home and away teams
- Select players for each team
- Click "Check Eligibility" to see suspension status
- Add cards directly to players using the card buttons

### Players Tab
- View all players with their card counts
- Add new players using the "Add Player" button
- Edit existing players by clicking the edit icon
- Delete players by clicking the delete icon
- Filter players by team or search by name

### Suspensions Tab
- View all currently suspended players
- Filter by team using the dropdown
- Export data to CSV format

## Suspension Rules

- **Yellow Cards**: 4 yellow cards = 1 match suspension
- **Red Cards**: 1 red card = 1 match suspension
- **Warning**: Players with 3 yellow cards receive a warning

## File Structure

\`\`\`
psl-suspension-tracker/
├── public/
│   ├── index.html          # Main HTML file
│   ├── style.css           # Styling
│   ├── script.js           # Frontend JavaScript
│   ├── football.webp       # Logo image
│   └── safa.png           # SAFA logo
├── server.js              # Express server
├── database.json          # Data storage
├── package.json           # Dependencies
└── README.md             # This file
\`\`\`

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Data Storage**: JSON file
- **Icons**: Font Awesome
- **Styling**: Custom CSS with CSS Grid and Flexbox

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
