# 🧛‍♂️ VampireCoder - Data Weaver Project

A dark, Dracula-inspired React application that weaves together data visualization and vampire mythology. This Data Weaver project tracks coding productivity with an inverse relationship to sunlight hours, proving that real developers thrive in the shadows. Built with Vite, React, Tailwind CSS, and Recharts.

## 🌙 The Vampire Coder Logic

This Data Weaver project is built on a simple but profound truth: **Less sunlight = More code**. 

The application simulates the productivity patterns of a vampire developer over 30 days, where:
- ☀️ **High sunlight hours** (13-14 hours) = Low productivity (0-50 lines of code)
- 🌙 **Low sunlight hours** (10-11 hours) = High productivity (300-500 lines of code)
- 🦇 **Peak coding happens in darkness** - when the sun sets, the real work begins

## 🌟 Features

- **Dark Dracula Theme**: Beautiful dark color palette that's easy on vampire eyes
- **Vampire Analytics Dashboard**: Track coding productivity over the last 30 days
- **Sunlight vs Code Correlation**: Interactive charts showing the inverse relationship
- **Three Chart Views**: 
  - Lines of Code (area chart)
  - Sunlight Hours (line chart) 
  - Correlation View (dual-axis comparison)
- **Productivity Metrics**: Total lines, average productivity, and peak coding days
- **Responsive Design**: Works perfectly on all devices (even in coffins)

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library for data visualization
- **Lucide React** - Beautiful icon library

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your system.

### Installation

1. Clone this repository:
   ```bash
   git clone <your-repo-url>
   cd VampireCoder
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview  # Preview the production build
```

## 📊 Data Weaving Logic

The `useVampireData` hook generates realistic vampire developer data using:

### Sunlight Simulation
- **Range**: 10-14 hours (simulating natural spring variation)
- **Algorithm**: Sine wave based on day of year + random noise for realism
- **Purpose**: Represents the vampire's nemesis - daylight

### Code Production Algorithm
```javascript
// The core vampire formula
const sunlightNormalized = (sunlight - 10) / 4; // 0 to 1 range
const codeIntensity = 1 - sunlightNormalized;   // Invert the relationship
const linesOfCode = 50 + codeIntensity * 450;   // Scale to 50-500 range
```

### Generated Metrics
- **Lines of Code**: 0-500 (inversely correlated to sunlight)
- **Productivity**: Percentage based on lines of code (max 500 = 100%)
- **Mood**: Energized (300+ lines), Focused (150-300), Sluggish (<150)
- **Date Tracking**: Last 30 days with proper date formatting

## 🎨 Color Palette

The Dracula-inspired theme includes:

- Background: `#282a36`
- Current Line: `#44475a`
- Foreground: `#f8f8f2`
- Comment: `#6272a4`
- Cyan: `#8be9fd`
- Green: `#50fa7b`
- Orange: `#ffb86c`
- Pink: `#ff79c6`
- Purple: `#bd93f9`
- Red: `#ff5555`
- Yellow: `#f1fa8c`

## 🌟 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Project Structure

```
VampireCoder/
├── src/
│   ├── App.jsx           # Main application component
│   ├── useVampireData.js # Data generation hook
│   ├── main.jsx          # React entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── tailwind.config.js    # Tailwind configuration
└── package.json          # Dependencies and scripts
```

## 🧛‍♂️ About Data Weaver Projects

This is a **Data Weaver** project - where data visualization meets creative storytelling. Data Weaver projects transform mundane metrics into engaging narratives, making data analysis both functional and fun.

## 📝 License

This project is open source and available under the MIT License.

---

*"In the darkness, we code. In the light, we sleep. This is the way of the vampire developer."* 🦇