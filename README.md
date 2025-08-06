# FIFA Player Cards

A React application that displays FIFA player cards using React Bootstrap components.

## Features

- **Player Cards**: Beautiful card layout displaying player information
- **React Bootstrap**: Styled with Bootstrap components for responsive design
- **Player Data**: Six featured players with complete information
- **Interactive Design**: Hover effects and smooth transitions
- **Responsive Layout**: Works on all screen sizes

## Project Structure

```
src/
├── players.js          # Player data array
├── Player.js           # Individual player card component
├── PlayersList.js      # Component that renders all players
├── App.js             # Main application component
├── App.css            # Application styles
└── index.js           # React entry point
```

## Player Information

Each player card displays:
- Name
- Team
- Nationality
- Jersey Number
- Age
- Player Image

## Featured Players

- Lionel Messi (Inter Miami CF)
- Cristiano Ronaldo (Al Nassr)
- Kylian Mbappé (Real Madrid)
- Erling Haaland (Manchester City)
- Kevin De Bruyne (Manchester City)
- Virgil van Dijk (Liverpool)

## Technologies Used

- React 18
- React Bootstrap
- Bootstrap 5
- CSS3 with custom styling

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Design Features

- **Gradient Background**: Beautiful blue gradient background
- **Card Hover Effects**: Cards scale up on hover for interactivity
- **Color Scheme**: Consistent blue theme throughout the application
- **Typography**: Clean, readable fonts with proper hierarchy
- **Jersey Number Badge**: Special styling for jersey numbers
- **Responsive Grid**: Bootstrap grid system for mobile-friendly layout

## Customization

### Adding New Players

Edit `src/players.js` and add new player objects with the following structure:

```javascript
{
  name: "Player Name",
  team: "Team Name",
  nationality: "Country",
  jerseyNumber: 10,
  age: 25,
  imageUrl: "image-url-here"
}
```

### Styling

- Modify `src/App.css` for global styles
- Edit inline styles in `src/Player.js` for card-specific styling
- Customize Bootstrap components in individual components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## License

This project is created for educational purposes.
