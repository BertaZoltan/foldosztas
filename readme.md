# King Nameless's Land Division (Nevenincs király földosztása)

A browser-based grid logic puzzle game built with modular Vanilla JavaScript, HTML5, and CSS3. The objective is to enclose houses with fences into isolated gardens matching each house's required size while maintaining a single continuous fence network.

🔗 **[Play Live Demo](https://bertazoltan.github.io/foldosztas/)**

![Gameplay shot](docs/image.png)

---

## 🎮 Game Rules & Mechanics

* **Garden Sizing:** Each house contains a number indicating the exact number of cells (including the house itself) its garden must occupy.
* **Isolation:** Gardens can touch diagonally, but never orthogonally (horizontally or vertically).
* **Continuous Fence:** All placed fences must form a single, unbroken orthogonally connected network across the board.
* **No 2×2 Blocks:** Fences cannot form solid 2×2 square blocks anywhere on the grid.
* **Controls:**
  * **Left-Click / Click & Drag:** Toggle cells between grass and fence.
  * **Right-Click:** Place or remove visual helper markers on grass cells to plan moves.

---

## 🛠️ Tech Stack & Architecture

* **Core:** Vanilla JavaScript (ES6+ Modules, OOP with private `#` class fields)
* **UI & Styling:** HTML5, CSS3 (Custom Properties, Flexbox, Keyframe Animations), Bootstrap 6
* **Persistence:** Browser `LocalStorage` API with JSON serialization

### Project Structure
```text
├── css/
│   └── style.css        # Responsive layout, theme variables, animations
├── js/
│   ├── index.js         # Main controller, DOM event handling, UI routing
│   ├── state.js         # GameMap & House models, map presets (Easy/Medium/Hard)
│   ├── logic.js         # Real-time rule validation & BFS graph traversal
│   ├── generators.js    # Dynamic grid rendering & visual error highlighting
│   ├── storage.js       # LocalStorage save/load & leaderboard persistence
│   ├── timer.js         # Stopwatch class
│   └── utils.js         # Custom Queue data structure for BFS
├── media/               # Tile sprites (grass, barrier, numbered houses)
└── index.html           # Single-page application views
```

### Key Technical Highlights

- **Graph-Based Validation Engine (`logic.js`):** Uses a custom `Queue` implementation and Breadth-First Search (BFS) to verify fence connectivity, measure individual garden sizes, detect merged gardens, and highlight rule violations in real time.
- **State Serialization (`storage.js`):** Serializes custom class instances (`GameMap`, `House`) into JSON for multi-slot game saving/loading and tracks best completion times per difficulty level.
- **Ergonomic Input Handling (`index.js`):** Supports smooth drag-to-draw fence placement while protecting user-marked cells from accidental overwrites.