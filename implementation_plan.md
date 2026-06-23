# Portfolio Overhaul for Utkarsh Sutar

Upgrade the existing basic portfolio into a high-fidelity, interactive, and visually polished developer portfolio using **React**, **Tailwind CSS**, and **JavaScript**. The design will keep the premium dark theme, glassmorphism, responsive layouts, and interactive developer-focused sections, while moving the UI into reusable React components.

## User Review Required

> [!IMPORTANT]
> The portfolio will be rebuilt as a React application using JavaScript and Tailwind CSS. Existing content, project links, contact details, journey details, and current portfolio ideas will be preserved while the implementation is reorganized into component-based sections.

> [!TIP]
> Interactive features such as the Skill Orbit, Developer Terminal, Journey Map, EngiWorld Flow Simulator, and GitHub Activity dashboard will be implemented with React state, reusable data objects, Tailwind utility classes, and small JavaScript helpers where needed.

## Proposed Stack

- **Framework**: React with JavaScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with a small global CSS layer for custom keyframes and reusable effects
- **Icons**: `lucide-react` for UI icons, plus custom inline SVGs only where brand/tech icons are needed
- **Fonts**: Google Fonts using `Outfit` for UI text and `Fira Code` for terminal/code surfaces

---

## Proposed File Structure

The current static files will be replaced or migrated into a React app structure:

1. `package.json`
2. `index.html`
3. `vite.config.js`
4. `tailwind.config.js`
5. `postcss.config.js`
6. `src/main.jsx`
7. `src/App.jsx`
8. `src/index.css`
9. `src/data/portfolio.js`
10. `src/components/Hero.jsx`
11. `src/components/SkillOrbit.jsx`
12. `src/components/DeveloperTerminal.jsx`
13. `src/components/JourneyMap.jsx`
14. `src/components/SkillsTimeline.jsx`
15. `src/components/Projects.jsx`
16. `src/components/EngiWorldSimulator.jsx`
17. `src/components/GitHubActivity.jsx`
18. `src/components/Contact.jsx`

The existing files can be kept temporarily as references during migration:

1. `Display.html`
2. `style.css`
3. `script.js`

---

## UI/UX Design System

- **Theme**: Premium dark interface with restrained glassmorphism and clear section rhythm.
- **Palette**:
  - Background: Near-black graphite (`#090b10`) with subtle neutral gradients
  - Panels: Semi-transparent dark surfaces with soft borders
  - Accents: Cyber Cyan (`#00f2fe`), Emerald (`#39ff14`), Amber (`#ffb86c`), and selective Violet (`#8b5cf6`)
- **Tailwind Setup**:
  - Extend `theme.colors` for portfolio-specific tokens.
  - Extend `boxShadow`, `animation`, and `keyframes` for glow, orbit, pulse, and typing effects.
  - Use component-friendly utility classes instead of large handcrafted CSS blocks.
- **Global CSS**:
  - Import fonts.
  - Add base body styles.
  - Add custom keyframes that are awkward to express repeatedly in JSX.
  - Add minimal reusable classes for glass panels, glow borders, and terminal text.

---

## Components & Sections

### 1. Hero & Profile Widget with Skill Orbit

- Build `Hero.jsx` as the top-level introduction section.
- Use `SkillOrbit.jsx` for the animated orbit widget.
- Include title, subtitles, focus tags, and CTA buttons.
- Render React, Java, Node.js, SQL, Python, and Git icons as orbiting items.

### 2. Interactive Developer Terminal

- Build `DeveloperTerminal.jsx` with React state for command history, input, and output.
- Supported commands:
  - `whoami`: Prints a concise intro bio.
  - `skills`: Renders an animated skill list.
  - `projects`: Shows project summaries inside the terminal.
  - `help`: Lists available commands.
  - `clear`: Resets terminal output.
- Add shortcut buttons for mobile and non-keyboard users.

### 3. About Me & Journey Map

- Build `JourneyMap.jsx` using data-driven timeline nodes.
- Timeline stages:
  - School
  - Computer Science
  - DSA
  - Web Development
  - Internship
  - Software Engineer
- Use hover/focus state to reveal node details and animate connecting paths.

### 4. Technical Skills & Learning Timeline

- Build `SkillsTimeline.jsx`.
- Organize skills by category:
  - Languages
  - Frontend
  - Backend
  - Databases
  - Tools
  - Concepts
- Add learning status groups:
  - Completed
  - Currently Learning
  - Future Goals

### 5. Featured Projects & EngiWorld Flow Simulator

- Build `Projects.jsx` for project cards.
- Build `EngiWorldSimulator.jsx` for the guided app-flow widget.
- Simulator steps:
  1. Select Year
  2. Select Department
  3. Select Resource
  4. Download Material
- Use React state to handle selected options, progress, and success state.

### 6. Simulated GitHub Activity Section

- Build `GitHubActivity.jsx`.
- Render a contribution grid from deterministic mock data.
- Include stat cards for:
  - Total Contributions
  - Current Streak
  - Longest Streak
- Include mock repo cards with commits, stars, and language badges.

### 7. Contact & Social Integration

- Build `Contact.jsx`.
- Show LinkedIn, GitHub, Email, and Portfolio links as focused contact actions.
- Add copy-to-clipboard behavior for email and portfolio URL using JavaScript.

---

## Implementation Steps

1. Initialize the React/Vite project files.
2. Configure Tailwind CSS and global styles.
3. Move portfolio content into `src/data/portfolio.js`.
4. Build the main layout in `src/App.jsx`.
5. Implement each section as a focused React component.
6. Add responsive Tailwind classes for mobile, tablet, and desktop.
7. Add interactive state logic for the terminal, journey map, simulator, and contact copy actions.
8. Run the development server and verify the portfolio in browser viewports.

---

## Verification Plan

### Automated Validation

- Run `npm install` if dependencies are missing.
- Run `npm run dev` to verify the Vite app starts.
- Run `npm run build` to confirm the production build succeeds.
- Check for console errors during local preview.

### Manual Verification

- Verify the hero, orbit widget, terminal, journey map, project simulator, GitHub section, and contact actions render correctly.
- Test terminal commands: `help`, `whoami`, `skills`, `projects`, and `clear`.
- Test the EngiWorld simulator from year selection through success state.
- Test copy-to-clipboard actions.
- Check responsive layouts at mobile, tablet, and desktop widths.
