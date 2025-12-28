THE SPICED REALMS OF FRUCTASIA - COMPLETE DEVELOPMENT GUIDE

TABLE OF CONTENTS

Game Vision & Core Prompt
Technology Stack & Setup
Complete File Structure
Core Configuration Files
Scene Implementations
Player & Character Systems
Enemy & Combat Systems
Boss Implementations
Game Systems (Items, Inventory, Quests)
UI Components
Website Implementation
Asset Specifications
Development Phases
Testing Checklist


SECTION 1: GAME VISION & CORE PROMPT
Game Vision Statement
The Spiced Realms of Fructasia is a top-down action-adventure game inspired by classic Zelda titles (Link to the Past, Minish Cap). Players explore an interconnected world of whimsical fruitcake kingdoms, solve environmental puzzles, discover secrets, collect artifacts, and uncover the mystery behind the Great Crumbling that threatens to destroy Fructasia.
Core Pillars:

Exploration - Seamless interconnected world with secrets everywhere
Combat - Simple but satisfying action combat with character-specific abilities
Puzzles - Environmental puzzles using character abilities and items
Discovery - Lore, upgrades, side quests, and hidden areas
Character Identity - Pip and Rummy play distinctly different


AI Development Prompt
Create a top-down action-adventure game called "The Spiced Realms of Fructasia" 
using Phaser 3, inspired by The Legend of Zelda series.

CORE GAMEPLAY:
- Top-down perspective with 8-directional movement
- Two playable characters: Pip Pocketloaf (speed/agility) and Captain Rummy 
  Nightwave (power/defense)
- Interconnected world map with multiple regions
- Real-time combat with dodge rolls, attacks, and special abilities
- Environmental puzzles using character abilities
- Collectible system: Crumb Crystals, Spice Runes, Recipe Pages
- Item system: Tools and equipment that unlock new areas
- Heart/health system with upgradeable maximum health
- Save system with multiple save slots

WORLD STRUCTURE:
The game world consists of interconnected regions:
1. Sweetport Harbor (Starting area - coastal town)
2. Gilded Crumb Empire (Central kingdom - main hub)
3. Rum-Navy Archipelagos (Southern islands - water-based)
4. Spice Towers & Forests (Northern wilderness)
5. Borderlands of Remix (Eastern experimental zone)
6. The Glacé Citadel (Final dungeon)

Each region contains:
- Overworld exploration areas
- Mini-dungeons with puzzles and mini-bosses
- Hidden secrets and collectibles
- NPCs with quests and lore
- Environmental hazards specific to the region

PROGRESSION SYSTEM:
- Find items that unlock new abilities (hookshot, lantern, etc.)
- Collect Spice Runes to upgrade abilities
- Discover heart pieces to increase max health
- Unlock fast travel points
- Complete side quests for rewards

ART STYLE:
- Pixel art with 32x32 character sprites
- Tile-based maps (16x16 tiles)
- Vintage 1930s-50s mascot aesthetic
- Warm color palette with emphasis on browns, golds, and food tones
- Clear visual hierarchy for gameplay clarity

TECHNICAL REQUIREMENTS:
- Built with Phaser 3
- Modular code structure
- Save/load system
- Inventory management
- Quest tracking
- Map system with fog of war
- Dialogue system
- Shop system

SECTION 2: TECHNOLOGY STACK & SETUP
Core Technology
Framework: Phaser 3.60.0

Excellent 2D game engine with pixel-perfect rendering
Built-in Arcade Physics (perfect for top-down movement)
Robust animation system
Scene management
Sprite atlases for efficient pixel art

Build Tool: Vite 4.3.0

Fast development server
Hot module replacement
Optimized production builds

Map Editor: Tiled Map Editor

Industry standard for 2D tile-based games
Exports to JSON (Phaser compatible)
Layer support for complex maps

Asset Creation:

Aseprite or Piskel for pixel art sprites
Tiled for level design
Audacity for sound effects


Initial Replit Setup
Step 1: Create New Replit Project
Template: Node.js or HTML/CSS/JS
Name: fructasia-game
Step 2: Initialize Project
bashnpm init -y
npm install phaser@3.60.0
npm install vite --save-dev
Step 3: Configure Replit
Create .replit file:
tomlrun = "npm run dev"
entrypoint = "src/main.js"

[nix]
channel = "stable-22_11"

[deployment]
run = ["npm", "run", "build"]
deploymentTarget = "static"
Step 4: Package.json Scripts
Edit package.json:
json{
  "name": "fructasia-game",
  "version": "1.0.0",
  "description": "The Spiced Realms of Fructasia - Top-Down Action Adventure",
  "main": "src/main.js",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "phaser": "^3.60.0"
  },
  "devDependencies": {
    "vite": "^4.3.0"
  }
}
Step 5: Vite Configuration
Create vite.config.js:
javascriptimport { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        manualChunks: {
          phaser: ['phaser']
        }
      }
    }
  },
  server: {
    port: 3000
  }
});
```

---

## SECTION 3: COMPLETE FILE STRUCTURE
```
fructasia-game/
├── index.html
├── package.json
├── vite.config.js
├── .replit
├── .gitignore
│
├── public/
│   ├── assets/
│   │   ├── sprites/
│   │   │   ├── characters/
│   │   │   │   ├── pip/
│   │   │   │   │   ├── pip-idle-up.png
│   │   │   │   │   ├── pip-idle-down.png
│   │   │   │   │   ├── pip-idle-left.png
│   │   │   │   │   ├── pip-idle-right.png
│   │   │   │   │   ├── pip-walk-up.png
│   │   │   │   │   ├── pip-walk-down.png
│   │   │   │   │   ├── pip-walk-left.png
│   │   │   │   │   ├── pip-walk-right.png
│   │   │   │   │   ├── pip-attack-up.png
│   │   │   │   │   ├── pip-attack-down.png
│   │   │   │   │   ├── pip-attack-left.png
│   │   │   │   │   ├── pip-attack-right.png
│   │   │   │   │   └── pip-roll.png
│   │   │   │   │
│   │   │   │   └── rummy/
│   │   │   │       ├── rummy-idle-up.png
│   │   │   │       ├── rummy-idle-down.png
│   │   │   │       ├── rummy-idle-left.png
│   │   │   │       ├── rummy-idle-right.png
│   │   │   │       ├── rummy-walk-up.png
│   │   │   │       ├── rummy-walk-down.png
│   │   │   │       ├── rummy-walk-left.png
│   │   │   │       ├── rummy-walk-right.png
│   │   │   │       ├── rummy-attack-up.png
│   │   │   │       ├── rummy-attack-down.png
│   │   │   │       ├── rummy-attack-left.png
│   │   │   │       ├── rummy-attack-right.png
│   │   │   │       └── rummy-spin.png
│   │   │   │
│   │   │   ├── enemies/
│   │   │   │   ├── stale-sentry.png
│   │   │   │   ├── mold-slime.png
│   │   │   │   ├── crumb-bat.png
│   │   │   │   ├── soggy-sentinel.png
│   │   │   │   └── corruption-golem.png
│   │   │   │
│   │   │   ├── npcs/
│   │   │   │   ├── sunny-aurelia.png
│   │   │   │   ├── grand-duke.png
│   │   │   │   ├── regent-icingworth.png
│   │   │   │   ├── sorcha-panforte.png
│   │   │   │   ├── nessa-pecanstone.png
│   │   │   │   ├── island-oracle.png
│   │   │   │   └── merchant.png
│   │   │   │
│   │   │   ├── bosses/
│   │   │   │   ├── brineborn-bulwark.png
│   │   │   │   ├── marchioness-mold.png
│   │   │   │   └── fractured-primordial.png
│   │   │   │
│   │   │   └── items/
│   │   │       ├── hookshot.png
│   │   │       ├── lantern.png
│   │   │       ├── compass.png
│   │   │       ├── crumb-boots.png
│   │   │       ├── rum-bottle.png
│   │   │       ├── heart-piece.png
│   │   │       ├── heart-container.png
│   │   │       ├── crumb-crystal.png
│   │   │       ├── spice-rune.png
│   │   │       └── recipe-page.png
│   │   │
│   │   ├── tilesets/
│   │   │   ├── sweetport-tiles.png
│   │   │   ├── empire-tiles.png
│   │   │   ├── archipelago-tiles.png
│   │   │   ├── forest-tiles.png
│   │   │   ├── borderlands-tiles.png
│   │   │   ├── citadel-tiles.png
│   │   │   └── dungeon-tiles.png
│   │   │
│   │   ├── ui/
│   │   │   ├── hearts.png
│   │   │   ├── heart-empty.png
│   │   │   ├── heart-half.png
│   │   │   ├── heart-full.png
│   │   │   ├── item-slot.png
│   │   │   ├── dialogue-box.png
│   │   │   ├── menu-bg.png
│   │   │   ├── button.png
│   │   │   └── map-icon.png
│   │   │
│   │   ├── particles/
│   │   │   ├── crumb-dust.png
│   │   │   ├── rum-splash.png
│   │   │   ├── sparkle.png
│   │   │   └── corruption-particle.png
│   │   │
│   │   └── audio/
│   │       ├── music/
│   │       │   ├── title-theme.mp3
│   │       │   ├── overworld-theme.mp3
│   │       │   ├── sweetport-theme.mp3
│   │       │   ├── empire-theme.mp3
│   │       │   ├── dungeon-theme.mp3
│   │       │   └── boss-theme.mp3
│   │       │
│   │       └── sfx/
│   │           ├── sword-slash.wav
│   │           ├── hit.wav
│   │           ├── player-hurt.wav
│   │           ├── enemy-die.wav
│   │           ├── item-get.wav
│   │           ├── door-open.wav
│   │           ├── puzzle-solve.wav
│   │           ├── heart-collect.wav
│   │           ├── menu-select.wav
│   │           └── footstep.wav
│   │
│   └── maps/
│       ├── overworld.json
│       ├── sweetport-harbor.json
│       ├── gilded-empire.json
│       ├── rum-archipelago.json
│       ├── spice-forest.json
│       ├── borderlands.json
│       ├── glace-citadel.json
│       │
│       └── dungeons/
│           ├── crumbling-docks.json
│           ├── sunken-cellar.json
│           └── spice-caverns.json
│
└── src/
    ├── main.js
    ├── config.js
    │
    ├── scenes/
    │   ├── BootScene.js
    │   ├── PreloadScene.js
    │   ├── MainMenuScene.js
    │   ├── CharacterSelectScene.js
    │   ├── GameScene.js
    │   ├── WorldMapScene.js
    │   ├── PauseMenuScene.js
    │   ├── InventoryScene.js
    │   ├── ShopScene.js
    │   ├── DialogueScene.js
    │   ├── GameOverScene.js
    │   └── VictoryScene.js
    │
    ├── entities/
    │   ├── Player.js
    │   ├── Pip.js
    │   ├── Rummy.js
    │   ├── Enemy.js
    │   ├── StaleSentry.js
    │   ├── MoldSlime.js
    │   ├── NPC.js
    │   ├── Boss.js
    │   ├── BrinebornBulwark.js
    │   ├── MarchionessMold.js
    │   ├── FracturedPrimordial.js
    │   └── Projectile.js
    │
    ├── systems/
    │   ├── CombatSystem.js
    │   ├── ItemSystem.js
    │   ├── InventorySystem.js
    │   ├── QuestSystem.js
    │   ├── DialogueSystem.js
    │   ├── SaveSystem.js
    │   ├── MapSystem.js
    │   ├── CollisionSystem.js
    │   └── PuzzleSystem.js
    │
    ├── ui/
    │   ├── HUD.js
    │   ├── HealthDisplay.js
    │   ├── ItemDisplay.js
    │   ├── MapDisplay.js
    │   ├── DialogueBox.js
    │   └── QuestLog.js
    │
    ├── data/
    │   ├── items.js
    │   ├── enemies.js
    │   ├── npcs.js
    │   ├── quests.js
    │   ├── dialogue.js
    │   └── lore.js
    │
    └── utils/
        ├── Constants.js
        ├── Helpers.js
        ├── Pathfinding.js
        └── GameData.js

SECTION 4: CORE CONFIGURATION FILES
File: index.html
html<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Spiced Realms of Fructasia</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #000;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      overflow: hidden;
    }
    #game-container {
      max-width: 100vw;
      max-height: 100vh;
    }
  </style>
</head>
<body>
  <div id="game-container"></div>
  <script type="module" src="/src/main.js"></script>
</body>
</html>

File: src/config.js
javascriptimport Phaser from 'phaser';

export const GAME_CONFIG = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 }, // Top-down, no gravity
      debug: false
    }
  },
  scene: [], // Scenes will be added in main.js
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

export const GAME_CONSTANTS = {
  TILE_SIZE: 16,
  
  // Movement
  PLAYER_SPEED: 100,
  ROLL_SPEED: 250,
  ROLL_DURATION: 400,
  
  // Combat
  ATTACK_COOLDOWN: 500,
  INVULNERABILITY_DURATION: 1000,
  KNOCKBACK_FORCE: 150,
  
  // Character specific
  PIP: {
    SPEED: 120,
    ATTACK_DAMAGE: 8,
    ATTACK_RANGE: 24,
    DASH_SPEED: 300,
    DASH_DURATION: 200,
    DASH_COOLDOWN: 1000,
    MAX_HEALTH: 6 // 3 hearts
  },
  
  RUMMY: {
    SPEED: 80,
    ATTACK_DAMAGE: 12,
    ATTACK_RANGE: 32,
    SPIN_DAMAGE: 15,
    SPIN_DURATION: 800,
    SPIN_COOLDOWN: 3000,
    MAX_HEALTH: 10, // 5 hearts
    DAMAGE_REDUCTION: 0.8
  },
  
  // World
  REGIONS: {
    SWEETPORT: 'sweetport-harbor',
    EMPIRE: 'gilded-empire',
    ARCHIPELAGO: 'rum-archipelago',
    FOREST: 'spice-forest',
    BORDERLANDS: 'borderlands',
    CITADEL: 'glace-citadel'
  },
  
  // Items
  ITEMS: {
    HOOKSHOT: 'hookshot',
    LANTERN: 'lantern',
    COMPASS: 'compass',
    MAP: 'map',
    CRUMB_BOOTS: 'crumb-boots',
    RUM_BOTTLE: 'rum-bottle'
  }
};

export const DEPTHS = {
  GROUND: 0,
  SHADOWS: 5,
  ITEMS: 10,
  ENEMIES: 15,
  PLAYER: 20,
  PROJECTILES: 25,
  EFFECTS: 30,
  UI: 100
};

File: src/utils/Constants.js
javascriptexport const DIRECTIONS = {
  UP: 'up',
  DOWN: 'down',
  LEFT: 'left',
  RIGHT: 'right'
};

export const ENEMY_TYPES = {
  STALE_SENTRY: 'stale-sentry',
  MOLD_SLIME: 'mold-slime',
  CRUMB_BAT: 'crumb-bat',
  SOGGY_SENTINEL: 'soggy-sentinel',
  CORRUPTION_GOLEM: 'corruption-golem'
};

export const COLLECTIBLE_TYPES = {
  HEART_PIECE: 'heart-piece',
  HEART_CONTAINER: 'heart-container',
  CRUMB_CRYSTAL: 'crumb-crystal',
  SPICE_RUNE: 'spice-rune',
  RECIPE_PAGE: 'recipe-page'
};

export const QUEST_STATUS = {
  NOT_STARTED: 'not-started',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed'
};

File: src/main.js
javascriptimport Phaser from 'phaser';
import { GAME_CONFIG } from './config.js';

// Import all scenes
import BootScene from './scenes/BootScene.js';
import PreloadScene from './scenes/PreloadScene.js';
import MainMenuScene from './scenes/MainMenuScene.js';
import CharacterSelectScene from './scenes/CharacterSelectScene.js';
import GameScene from './scenes/GameScene.js';
import WorldMapScene from './scenes/WorldMapScene.js';
import PauseMenuScene from './scenes/PauseMenuScene.js';
import InventoryScene from './scenes/InventoryScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import VictoryScene from './scenes/VictoryScene.js';

// Add scenes to config
GAME_CONFIG.scene = [
  BootScene,
  PreloadScene,
  MainMenuScene,
  CharacterSelectScene,
  GameScene,
  WorldMapScene,
  PauseMenuScene,
  InventoryScene,
  GameOverScene,
  VictoryScene
];

// Create game instance
const game = new Phaser.Game(GAME_CONFIG);

// Global game data
window.gameData = {
  selectedCharacter: null,
  currentRegion: 'sweetport-harbor',
  playerStats: {
    health: 6,
    maxHealth: 6,
    crumbCrystals: 0,
    spiceRunes: 0,
    recipePagesCollected: []
  },
  inventory: {
    items: [],
    equippedItem: null
  },
  quests: {},
  unlockedRegions: ['sweetport-harbor'],
  fastTravelPoints: [],
  gameCompleted: false
};

// Expose game instance globally for debugging
window.game = game;

SECTION 5: SCENE IMPLEMENTATIONS
File: src/scenes/BootScene.js
javascriptimport Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    // Load only essential boot assets
    // For now, just load a simple loading screen background
    this.cameras.main.setBackgroundColor('#2a1810');
    
    // Create simple loading text
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    
    this.add.text(width / 2, height / 2, 'Loading...', {
      font: '32px monospace',
      fill: '#ffa500'
    }).setOrigin(0.5);
  }

  create() {
    this.scene.start('PreloadScene');
  }
}

File: src/scenes/PreloadScene.js
javascriptimport Phaser from 'phaser';

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreloadScene' });
  }

  preload() {
    // Display loading bar
    this.createLoadingBar();

    // Load all game assets
    this.loadSprites();
    this.loadTilemaps();
    this.loadAudio();
    this.loadUI();
  }

  createLoadingBar() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Progress bar background
    const progressBox = this.add.graphics();
    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

    // Progress bar fill
    const progressBar = this.add.graphics();

    // Loading text
    const loadingText = this.add.text(width / 2, height / 2 - 50, 'Loading The Spiced Realms...', {
      font: '20px monospace',
      fill: '#ffa500'
    });
    loadingText.setOrigin(0.5);

    // Percentage text
    const percentText = this.add.text(width / 2, height / 2, '0%', {
      font: '18px monospace',
      fill: '#ffffff'
    });
    percentText.setOrigin(0.5);

    // Asset being loaded text
    const assetText = this.add.text(width / 2, height / 2 + 50, '', {
      font: '14px monospace',
      fill: '#d2b48c'
    });
    assetText.setOrigin(0.5);

    // Update progress bar
    this.load.on('progress', (value) => {
      percentText.setText(parseInt(value * 100) + '%');
      progressBar.clear();
      progressBar.fillStyle(0xffa500, 1);
      progressBar.fillRect(width / 2 - 150, height / 2 - 15, 300 * value, 30);
    });

    // Update asset text
    this.load.on('fileprogress', (file) => {
      assetText.setText('Loading: ' + file.key);
    });

    // Clean up on complete
    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
      percentText.destroy();
      assetText.destroy();
    });
  }

  loadSprites() {
    // Pip sprites
    this.load.spritesheet('pip-idle-down', 'assets/sprites/characters/pip/pip-idle-down.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-idle-up', 'assets/sprites/characters/pip/pip-idle-up.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-idle-left', 'assets/sprites/characters/pip/pip-idle-left.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-idle-right', 'assets/sprites/characters/pip/pip-idle-right.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    
    this.load.spritesheet('pip-walk-down', 'assets/sprites/characters/pip/pip-walk-down.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-walk-up', 'assets/sprites/characters/pip/pip-walk-up.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-walk-left', 'assets/sprites/characters/pip/pip-walk-left.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-walk-right', 'assets/sprites/characters/pip/pip-walk-right.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    this.load.spritesheet('pip-attack-down', 'assets/sprites/characters/pip/pip-attack-down.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-attack-up', 'assets/sprites/characters/pip/pip-attack-up.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-attack-left', 'assets/sprites/characters/pip/pip-attack-left.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('pip-attack-right', 'assets/sprites/characters/pip/pip-attack-right.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    this.load.spritesheet('pip-roll', 'assets/sprites/characters/pip/pip-roll.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    // Rummy sprites (similar structure)
    this.load.spritesheet('rummy-idle-down', 'assets/sprites/characters/rummy/rummy-idle-down.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-idle-up', 'assets/sprites/characters/rummy/rummy-idle-up.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-idle-left', 'assets/sprites/characters/rummy/rummy-idle-left.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-idle-right', 'assets/sprites/characters/rummy/rummy-idle-right.png', {
      frameWidth: 48,
      frameHeight: 48
    });

    this.load.spritesheet('rummy-walk-down', 'assets/sprites/characters/rummy/rummy-walk-down.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-walk-up', 'assets/sprites/characters/rummy/rummy-walk-up.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-walk-left', 'assets/sprites/characters/rummy/rummy-walk-left.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-walk-right', 'assets/sprites/characters/rummy/rummy-walk-right.png', {
      frameWidth: 48,
      frameHeight: 48
    });

    this.load.spritesheet('rummy-attack-down', 'assets/sprites/characters/rummy/rummy-attack-down.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-attack-up', 'assets/sprites/characters/rummy/rummy-attack-up.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-attack-left', 'assets/sprites/characters/rummy/rummy-attack-left.png', {
      frameWidth: 48,
      frameHeight: 48
    });
    this.load.spritesheet('rummy-attack-right', 'assets/sprites/characters/rummy/rummy-attack-right.png', {
      frameWidth: 48,
      frameHeight: 48
    });

    this.load.spritesheet('rummy-spin', 'assets/sprites/characters/rummy/rummy-spin.png', {
      frameWidth: 64,
      frameHeight: 64
    });

    // Enemy sprites
    this.load.spritesheet('stale-sentry', 'assets/sprites/enemies/stale-sentry.png', {
      frameWidth: 32,
      frameHeight: 32
    });
    this.load.spritesheet('mold-slime', 'assets/sprites/enemies/mold-slime.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    // Boss sprites
    this.load.spritesheet('brineborn-bulwark', 'assets/sprites/bosses/brineborn-bulwark.png', {
      frameWidth: 96,
      frameHeight: 96
    });

    // Item sprites
    this.load.image('heart-piece', 'assets/sprites/items/heart-piece.png');
    this.load.image('crumb-crystal', 'assets/sprites/items/crumb-crystal.png');
    this.load.image('spice-rune', 'assets/sprites/items/spice-rune.png');
    this.load.image('recipe-page', 'assets/sprites/items/recipe-page.png');
  }

  loadTilemaps() {
    // Tilesets
    this.load.image('sweetport-tiles', 'assets/tilesets/sweetport-tiles.png');
    this.load.image('empire-tiles', 'assets/tilesets/empire-tiles.png');
    this.load.image('forest-tiles', 'assets/tilesets/forest-tiles.png');

    // Maps
    this.load.tilemapTiledJSON('sweetport-harbor', 'assets/maps/sweetport-harbor.json');
    this.load.tilemapTiledJSON('gilded-empire', 'assets/maps/gilded-empire.json');
  }

  loadAudio() {
    // Music
    this.load.audio('title-music', 'assets/audio/music/title-theme.mp3');
    this.load.audio('overworld-music', 'assets/audio/music/overworld-theme.mp3');
    this.load.audio('boss-music', 'assets/audio/music/boss-theme.mp3');

    // SFX
    this.load.audio('sword-slash', 'assets/audio/sfx/sword-slash.wav');
    this.load.audio('hit', 'assets/audio/sfx/hit.wav');
    this.load.audio('player-hurt', 'assets/audio/sfx/player-hurt.wav');
    this.load.audio('item-get', 'assets/audio/sfx/item-get.wav');
    this.load.audio('heal', 'assets/audio/sfx/heart-collect.wav');
    this.load.audio('menu-select', 'assets/audio/sfx/menu-select.wav');
  }

  loadUI() {
    this.load.image('heart-full', 'assets/ui/heart-full.png');
    this.load.image('heart-half', 'assets/ui/heart-half.png');
    this.load.image('heart-empty', 'assets/ui/heart-empty.png');
    this.load.image('item-slot', 'assets/ui/item-slot.png');
    this.load.image('dialogue-box', 'assets/ui/dialogue-box.png');
  }

  create() {
    // Create all animations
    this.createAnimations();
    
    // Move to main menu
    this.scene.start('MainMenuScene');
  }

  createAnimations() {
    // Pip animations - Idle
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `pip-idle-${dir}`,
        frames: this.anims.generateFrameNumbers(`pip-idle-${dir}`, { start: 0, end: 3 }),
        frameRate: 8,
        repeat: -1
      });
    });

    // Pip animations - Walk
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `pip-walk-${dir}`,
        frames: this.anims.generateFrameNumbers(`pip-walk-${dir}`, { start: 0, end: 7 }),
        frameRate: 12,
        repeat: -1
      });
    });

    // Pip animations - Attack
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `pip-attack-${dir}`,
        frames: this.anims.generateFrameNumbers(`pip-attack-${dir}`, { start: 0, end: 3 }),
        frameRate: 15,
        repeat: 0
      });
    });

    // Pip roll
    this.anims.create({
      key: 'pip-roll',
      frames: this.anims.generateFrameNumbers('pip-roll', { start: 0, end: 5 }),
      frameRate: 15,
      repeat: 0
    });

    // Rummy animations - Idle
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `rummy-idle-${dir}`,
        frames: this.anims.generateFrameNumbers(`rummy-idle-${dir}`, { start: 0, end: 3 }),
        frameRate: 6,
        repeat: -1
      });
    });

    // Rummy animations - Walk
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `rummy-walk-${dir}`,
        frames: this.anims.generateFrameNumbers(`rummy-walk-${dir}`, { start: 0, end: 7 }),
        frameRate: 10,
        repeat: -1
      });
    });

    // Rummy animations - Attack
    ['up', 'down', 'left', 'right'].forEach(dir => {
      this.anims.create({
        key: `rummy-attack-${dir}`,
        frames: this.anims.generateFrameNumbers(`rummy-attack-${dir}`, { start: 0, end: 3 }),
        frameRate: 12,
        repeat: 0
      });
    });

    // Rummy spin
    this.anims.create({
      key: 'rummy-spin',
      frames: this.anims.generateFrameNumbers('rummy-spin', { start: 0, end: 7 }),
      frameRate: 15,
      repeat: 0
    });

    // Enemy animations
    this.anims.create({
      key: 'sentry-idle',
      frames: this.anims.generateFrameNumbers('stale-sentry', { start: 0, end: 3 }),
      frameRate: 6,
      repeat: -1
    });

    this.anims.create({
      key: 'sentry-walk',
      frames: this.anims.generateFrameNumbers('stale-sentry', { start: 4, end: 7 }),
      frameRate: 8,
      repeat: -1
    });

    this.anims.create({
      key: 'slime-idle',
      frames: this.anims.generateFrameNumbers('mold-slime', { start: 0, end: 3 }),
      frameRate: 6,
      repeat: -1
    });
  }
}

File: src/scenes/MainMenuScene.js
javascriptimport Phaser from 'phaser';

export default class MainMenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MainMenuScene' });
  }

  create() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Background
    this.add.rectangle(0, 0, width, height, 0x2a1810).setOrigin(0);

    // Title
    const title = this.add.text(width / 2, height / 3, 'THE SPICED REALMS\nOF FRUCTASIA', {
      font: 'bold 48px monospace',
      fill: '#ffa500',
      align: 'center',
      stroke: '#000000',
      strokeThickness: 6
    });
    title.setOrigin(0.5);

    // Subtitle
    const subtitle = this.add.text(width / 2, height / 3 + 120, 'An Adventure Through the Crumbling Kingdoms', {
      font: '20px monospace',
      fill: '#d2b48c',
      align: 'center'
    });
    subtitle.setOrigin(0.5);

    // Menu buttons
    const startButton = this.createButton(width / 2, height / 2 + 50, 'NEW GAME');
    const continueButton = this.createButton(width / 2, height / 2 + 130, 'CONTINUE');
    const optionsButton = this.createButton(width / 2, height / 2 + 210, 'OPTIONS');

    // Check if save data exists
    const hasSaveData = localStorage.getItem('fructasia_save');
    if (!hasSaveData) {
      continueButton.setAlpha(0.5);
      continueButton.disableInteractive();
    }

    startButton.on('pointerdown', () => {
      this.sound.play('menu-select', { volume: 0.5 });
      this.scene.start('CharacterSelectScene');
    });

    continueButton.on('pointerdown', () => {
      if (hasSaveData) {
        this.sound.play('menu-select', { volume: 0.5 });
        // Load game data
        this.loadGame();
        this.scene.start('GameScene');
      }
    });

    optionsButton.on('pointerdown', () => {
      this.sound.play('menu-select', { volume: 0.5 });
      console.log('Options menu not yet implemented');
    });

    // Play title music if not already playing
    if (!this.sound.get('title-music')) {
      this.sound.play('title-music', { volume: 0.5, loop: true });
    }
  }

  createButton(x, y, text) {
    const button = this.add.text(x, y, text, {
      font: 'bold 28px monospace',
      fill: '#ffffff',
      backgroundColor: '#5a3a1a',
      padding: { x: 30, y: 15 }
    });
    button.setOrigin(0.5);
    button.setInteractive({ useHandCursor: true });

    button.on('pointerover', () => {
      button.setStyle({ fill: '#ffa500', backgroundColor: '#3a2410' });
    });

    button.on('pointerout', () => {
      button.setStyle({ fill: '#ffffff', backgroundColor: '#5a3a1a' });
    });

    return button;
  }

  loadGame() {
    const saveData = JSON.parse(localStorage.getItem('fructasia_save'));
    if (saveData) {
      window.gameData = saveData;
    }
  }
}

File: src/scenes/CharacterSelectScene.js
javascriptimport Phaser from 'phaser';

export default class CharacterSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CharacterSelectScene' });
  }

  create() {
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    // Background
    this.add.rectangle(0, 0, width, height, 0x2a1810).setOrigin(0);

    // Title
    const title = this.add.text(width / 2, 80, 'CHOOSE YOUR HERO', {
      font: 'bold 40px monospace',
      fill: '#ffa500',
      stroke: '#000000',
      strokeThickness: 4
    });
    title.setOrigin(0.5);

    // Character cards
    this.createCharacterCard(width / 3, height / 2, 'pip', 'Pip Pocketloaf');
    this.createCharacterCard(2 * width / 3, height / 2, 'rummy', 'Captain Rummy Nightwave');

    // Back button
    const backButton = this.add.text(50, height - 50, '< BACK', {
      font: 'bold 20px monospace',
      fill: '#ffffff'
    });
    backButton.setOrigin(0, 1);
    backButton.setInteractive({ useHandCursor: true });
    
    backButton.on('pointerover', () => {
      backButton.setStyle({ fill: '#ffa500' });
    });
    
    backButton.on('pointerout', () => {
      backButton.setStyle({ fill: '#ffffff' });
    });
    
    backButton.on('pointerdown', () => {
      this.sound.play('menu-select', { volume: 0.5 });
      this.scene.start('MainMenuScene');
    });
  }

  createCharacterCard(x, y, characterKey, characterName) {
    // Card background
    const card = this.add.rectangle(x, y, 380, 480, 0x5a3a1a);
    card.setStrokeStyle(4, 0xffa500);

    // Character name
    const nameText = this.add.text(x, y - 200, characterName, {
      font: 'bold 28px monospace',
      fill: '#ffa500',
      align: 'center'
    });
    nameText.setOrigin(0.5);

    // Character sprite placeholder (you can replace with actual sprite)
    const sprite = this.add.rectangle(x, y - 80, 120, 120, characterKey === 'pip' ? 0xffa500 : 0x8b4513);
    sprite.setStrokeStyle(2, 0xffffff);

    // Stats display
    const stats = this.getCharacterStats(characterKey);
    const statsText = this.add.text(x, y + 40, stats, {
      font: '18px monospace',
      fill: '#f5deb3',
      align: 'center',
      lineSpacing: 8
    });
    statsText.setOrigin(0.5);

    // Description
    const description = this.getCharacterDescription(characterKey);
    const descText = this.add.text(x, y + 140, description, {
      font: '14px monospace',
      fill: '#d2b48c',
      align: 'center',
      wordWrap: { width: 340 }
    });
    descText.setOrigin(0.5);

    // Select button
    const selectButton = this.add.text(x, y + 210, 'SELECT', {
      font: 'bold 24px monospace',
      fill: '#2a1810',
      backgroundColor: '#ffa500',
      padding: { x: 40, y: 12 }
    });
    selectButton.setOrigin(0.5);
    selectButton.setInteractive({ useHandCursor: true });

    selectButton.on('pointerover', () => {
      selectButton.setScale(1.05);
      card.setStrokeStyle(6, 0xffb84d);
    });

    selectButton.on('pointerout', () => {
      selectButton.setScale(1);
      card.setStrokeStyle(4, 0xffa500);
    });

    selectButton.on('pointerdown', () => {
      this.sound.play('menu-select', { volume: 0.5 });
      window.gameData.selectedCharacter = characterKey;
      
      // Set initial health based on character
      if (characterKey === 'pip') {
        window.gameData.playerStats.health = 6;
        window.gameData.playerStats.maxHealth = 6;
      } else {
        window.gameData.playerStats.health = 10;
        window.gameData.playerStats.maxHealth = 10;
      }
      
      this.time.delayedCall(200, () => {
        // Stop title music
        const titleMusic = this.sound.get('title-music');
        if (titleMusic) {
          titleMusic.stop();
        }
        this.scene.start('GameScene');
      });
    });
  }

  getCharacterStats(characterKey) {
    if (characterKey === 'pip') {
      return `Speed:    ★★★★★
Power:    ★★★☆☆
Defense:  ★★☆☆☆

Special: Crumb Dash`;
    } else {
      return `Speed:    ★★★☆☆
Power:    ★★★★★
Defense:  ★★★★☆

Special: Barrel Spin`;
    }
  }

  getCharacterDescription(characterKey) {
    if (characterKey === 'pip') {
      return 'Fast and agile mini adventurer. Excels at exploration with quick movements and gap-crossing dash ability.';
    } else {
      return 'Powerful rum cake captain. Deals heavy damage and withstands more hits. Spin attack clears enemy groups.';
    }
  }
}

File: src/scenes/GameScene.js
javascriptimport Phaser from 'phaser';
import Pip from '../entities/Pip.js';
import Rummy from '../entities/Rummy.js';
import HUD from '../ui/HUD.js';
import { DEPTHS } from '../config.js';

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Current region (start at Sweetport Harbor)
    this.currentRegion = window.gameData.currentRegion || 'sweetport-harbor';
    
    // Create tilemap
    this.createTilemap();
    
    // Create player
    this.createPlayer();
    
    // Setup camera
    this.setupCamera();
    
    // Create groups
    this.enemies = this.physics.add.group();
    this.collectibles = this.physics.add.group();
    this.npcs = this.physics.add.group();
    
    // Setup collisions
    this.setupCollisions();
    
    // Create HUD
    this.hud = new HUD(this);
    
    // Spawn initial content
    this.spawnRegionContent();
    
    // Play region music
    this.playRegionMusic();
    
    // Setup pause functionality
    this.input.keyboard.on('keydown-ESC', () => {
      this.scene.pause();
      this.scene.launch('PauseMenuScene');
    });
  }

  createTilemap() {
    // Create map from Tiled JSON
    this.map = this.make.tilemap({ key: this.currentRegion });
    
    // Add tilesets (adjust names based on your Tiled setup)
    const tileset = this.map.addTilesetImage('sweetport-tiles');
    
    // Create layers
    this.groundLayer = this.map.createLayer('Ground', tileset, 0, 0);
    this.decorLayer = this.map.createLayer('Decorations', tileset, 0, 0);
    this.wallsLayer = this.map.createLayer('Walls', tileset, 0, 0);
    
    // Set collision on walls layer
    this.wallsLayer.setCollisionByProperty({ collides: true });
    
    // Set depths
    this.groundLayer.setDepth(DEPTHS.GROUND);
    this.decorLayer.setDepth(DEPTHS.GROUND + 1);
    this.wallsLayer.setDepth(DEPTHS.GROUND + 2);
    
    // World bounds based on map size
    const mapWidth = this.map.widthInPixels;
    const mapHeight = this.map.heightInPixels;
    this.physics.world.setBounds(0, 0, mapWidth, mapHeight);
  }

  createPlayer() {
    // Get spawn position from map (or use default)
    const spawnPoint = this.map.findObject('Objects', obj => obj.name === 'spawn');
    const startX = spawnPoint ? spawnPoint.x : 200;
    const startY = spawnPoint ? spawnPoint.y : 200;
    
    // Create appropriate character
    if (window.gameData.selectedCharacter === 'pip') {
      this.player = new Pip(this, startX, startY);
    } else {
      this.player = new Rummy(this, startX, startY);
    }
    
    // Set health from saved data
    this.player.health = window.gameData.playerStats.health;
    this.player.maxHealth = window.gameData.playerStats.maxHealth;
  }

  setupCamera() {
    const mapWidth = this.map.widthInPixels;
    const mapHeight = this.map.heightInPixels;
    
    this.cameras.main.setBounds(0, 0, mapWidth, mapHeight);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setZoom(1);
  }

  setupCollisions() {
    // Player collisions
    this.physics.add.collider(this.player, this.wallsLayer);
    this.physics.add.overlap(this.player, this.enemies, this.playerEnemyCollision, null, this);
    this.physics.add.overlap(this.player, this.collectibles, this.collectItem, null, this);
    this.physics.add.overlap(this.player, this.npcs, this.npcInteraction, null, this);
    
    // Enemy collisions
    this.physics.add.collider(this.enemies, this.wallsLayer);
    this.physics.add.collider(this.enemies, this.enemies);
  }

  playerEnemyCollision(player, enemy) {
    // If player is rolling, they're invulnerable
    if (player.isRolling || player.isInvulnerable) {
      return;
    }
    
    // Take damage
    player.takeDamage(enemy.contactDamage || 10, enemy);
  }

  collectItem(player, item) {
    if (item.collect) {
      item.collect(player);
    }
  }

  npcInteraction(player, npc) {
    // Show interaction prompt
    if (!this.interactPrompt) {
      this.interactPrompt = this.add.text(npc.x, npc.y - 40, 'Press SPACE', {
        font: '12px monospace',
        fill: '#ffffff',
        backgroundColor: '#000000',
        padding: { x: 8, y: 4 }
      });
      this.interactPrompt.setOrigin(0.5);
      this.interactPrompt.setDepth(DEPTHS.UI);
    }
    
    // Check for interaction key
    if (Phaser.Input.Keyboard.JustDown(this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE))) {
      if (npc.dialogue) {
        this.showDialogue(npc.dialogue);
      }
    }
  }

  spawnRegionContent() {
    // Spawn enemies from map objects
    const enemyObjects = this.map.getObjectLayer('Enemies');
    if (enemyObjects) {
      enemyObjects.objects.forEach(obj => {
        this.spawnEnemy(obj.x, obj.y, obj.type);
      });
    }
    
    // Spawn collectibles from map objects
    const itemObjects = this.map.getObjectLayer('Items');
    if (itemObjects) {
      itemObjects.objects.forEach(obj => {
        this.spawnCollectible(obj.x, obj.y, obj.type);
      });
    }
    
    // Spawn NPCs from map objects
    const npcObjects = this.map.getObjectLayer('NPCs');
    if (npcObjects) {
      npcObjects.objects.forEach(obj => {
        this.spawnNPC(obj.x, obj.y, obj.name);
      });
    }
  }

  spawnEnemy(x, y, type) {
    // Import enemy classes as needed
    const StaleSentry = require('../entities/StaleSentry.js').default;
    
    let enemy;
    switch(type) {
      case 'stale-sentry':
        enemy = new StaleSentry(this, x, y);
        break;
      // Add other enemy types
      default:
        console.warn(`Unknown enemy type: ${type}`);
        return;
    }
    
    this.enemies.add(enemy);
  }

  spawnCollectible(x, y, type) {
    let collectible;
    
    switch(type) {
      case 'heart-piece':
        collectible = this.add.image(x, y, 'heart-piece');
        break;
      case 'crumb-crystal':
        collectible = this.add.image(x, y, 'crumb-crystal');
        break;
      case 'spice-rune':
        collectible = this.add.image(x, y, 'spice-rune');
        break;
      default:
        console.warn(`Unknown collectible type: ${type}`);
        return;
    }
    
    this.physics.add.existing(collectible);
    collectible.body.setAllowGravity(false);
    collectible.setDepth(DEPTHS.ITEMS);
    
    // Add collect behavior
    collectible.collect = (player) => {
      switch(type) {
        case 'heart-piece':
          // Collect heart piece (4 = 1 container)
          window.gameData.playerStats.heartPieces = (window.gameData.playerStats.heartPieces || 0) + 1;
          if (window.gameData.playerStats.heartPieces >= 4) {
            player.increaseMaxHealth(2); // 1 heart = 2 HP
            window.gameData.playerStats.heartPieces = 0;
          }
          break;
        case 'crumb-crystal':
          window.gameData.playerStats.crumbCrystals += 10;
          break;
        case 'spice-rune':
          window.gameData.playerStats.spiceRunes += 1;
          break;
      }
      
      this.sound.play('item-get', { volume: 0.5 });
      collectible.destroy();
    };
    
    this.collectibles.add(collectible);
    
    // Floating animation
    this.tweens.add({
      targets: collectible,
      y: y - 5,
      duration: 1000,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    });
  }

  spawnNPC(x, y, name) {
    const npc = this.add.rectangle(x, y, 32, 48, 0xffd700);
    this.physics.add.existing(npc, true);
    npc.setDepth(DEPTHS.PLAYER - 1);
    
    npc.name = name;
    npc.dialogue = this.getNPCDialogue(name);
    
    this.npcs.add(npc);
  }

  getNPCDialogue(name) {
    // Return dialogue based on NPC name
    const dialogues = {
      'Sunny Aurelia Crumb': [
        "Welcome to Sweetport Harbor!",
        "The realm is experiencing the Great Crumbling...",
        "Please, help us investigate what's causing this!"
      ],
      'Merchant': [
        "Looking to buy some supplies?",
        "I've got crumb crystals and healing items!"
      ]
    };
    
    return dialogues[name] || ["Hello there!"];
  }

  showDialogue(messages) {
    // Simple dialogue system
    // In full implementation, this would launch DialogueScene
    console.log('Dialogue:', messages);
  }

  playRegionMusic() {
    // Stop any current music
    this.sound.stopAll();
    
    // Play appropriate music for region
    const musicKey = this.currentRegion === 'sweetport-harbor' ? 'overworld-music' : 'overworld-music';
    this.sound.play(musicKey, { volume: 0.4, loop: true });
  }

  update(time, delta) {
    if (this.player) {
      this.player.update(time, delta);
    }
    
    // Update enemies
    this.enemies.children.entries.forEach(enemy => {
      if (enemy.update) {
        enemy.update(time, delta);
      }
    });
    
    // Update interaction prompt position
    if (this.interactPrompt && this.interactPrompt.active) {
      // Check if still near NPC
      let nearNPC = false;
      this.npcs.children.entries.forEach(npc => {
        const distance = Phaser.Math.Distance.Between(
          this.player.x, this.player.y,
          npc.x, npc.y
        );
        if (distance < 50) {
          nearNPC = true;
          this.interactPrompt.setPosition(npc.x, npc.y - 40);
        }
      });
      
      if (!nearNPC) {
        this.interactPrompt.destroy();
        this.interactPrompt = null;
      }
    }
  }
}

Due to character limits, I'll continue this document in the next section. Would you like me to:

Continue with the remaining sections (Player/Character implementations, Enemy systems, Boss systems, etc.) in the same format?
Or would you prefer I create a condensed version that focuses on the most critical code sections?

Let me know how you'd like me to proceed with completing this comprehensive guide!Continue with the remaining sections (Player/Character implementations, Enemy systems, Boss systems, etc.) in the same format4:25 PMSECTION 6: PLAYER & CHARACTER SYSTEMS
File: src/entities/Player.js
javascriptimport Phaser from 'phaser';
import { GAME_CONSTANTS, DEPTHS } from '../config.js';

export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, spriteKey) {
    super(scene, x, y, spriteKey);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(DEPTHS.PLAYER);
    this.body.setSize(16, 16);
    this.body.setOffset(8, 16);

    // Stats
    this.health = GAME_CONSTANTS.MAX_HEALTH;
    this.maxHealth = GAME_CONSTANTS.MAX_HEALTH;
    this.isAlive = true;
    this.isInvulnerable = false;
    
    // Movement
    this.speed = GAME_CONSTANTS.PLAYER_SPEED;
    this.facing = 'down'; // up, down, left, right
    this.isMoving = false;
    
    // Combat
    this.attackDamage = 10;
    this.attackRange = 24;
    this.isAttacking = false;
    this.canAttack = true;
    this.attackCooldown = GAME_CONSTANTS.ATTACK_COOLDOWN;
    
    // Rolling/dodging
    this.isRolling = false;
    this.canRoll = true;
    this.rollSpeed = GAME_CONSTANTS.ROLL_SPEED;
    this.rollDuration = GAME_CONSTANTS.ROLL_DURATION;
    
    // Items
    this.equippedItem = null;
    this.canUseItem = true;
    
    // Input
    this.cursors = scene.input.keyboard.createCursorKeys();
    this.attackKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
    this.itemKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
    this.rollKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.C);
    this.mapKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.M);
    this.interactKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    
    // WASD alternative
    this.keyW = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
    this.keyA = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.keyS = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    this.keyD = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
  }

  update(time, delta) {
    if (!this.isAlive) return;

    if (this.isAttacking || this.isRolling) {
      // Don't process movement during actions
      return;
    }

    this.handleMovement();
    this.handleActions();
    this.updateAnimation();
  }

  handleMovement() {
    let velocityX = 0;
    let velocityY = 0;

    // Check input (arrow keys or WASD)
    if (this.cursors.left.isDown || this.keyA.isDown) {
      velocityX = -this.speed;
      this.facing = 'left';
      this.isMoving = true;
    } else if (this.cursors.right.isDown || this.keyD.isDown) {
      velocityX = this.speed;
      this.facing = 'right';
      this.isMoving = true;
    }

    if (this.cursors.up.isDown || this.keyW.isDown) {
      velocityY = -this.speed;
      this.facing = 'up';
      this.isMoving = true;
    } else if (this.cursors.down.isDown || this.keyS.isDown) {
      velocityY = this.speed;
      this.facing = 'down';
      this.isMoving = true;
    }

    // Diagonal movement normalization
    if (velocityX !== 0 && velocityY !== 0) {
      velocityX *= 0.707; // Math.sqrt(0.5)
      velocityY *= 0.707;
    }

    // Apply movement
    this.setVelocity(velocityX, velocityY);

    // Update facing for diagonal movement
    if (velocityX !== 0 && velocityY !== 0) {
      // Prioritize horizontal facing for diagonals
      this.facing = velocityX > 0 ? 'right' : 'left';
    }

    this.isMoving = (velocityX !== 0 || velocityY !== 0);
  }

  handleActions() {
    // Attack
    if (Phaser.Input.Keyboard.JustDown(this.attackKey) && this.canAttack) {
      this.attack();
    }

    // Roll/dodge
    if (Phaser.Input.Keyboard.JustDown(this.rollKey) && this.canRoll) {
      this.roll();
    }

    // Use item
    if (Phaser.Input.Keyboard.JustDown(this.itemKey) && this.canUseItem && this.equippedItem) {
      this.useItem();
    }

    // Open map
    if (Phaser.Input.Keyboard.JustDown(this.mapKey)) {
      this.scene.scene.pause();
      this.scene.scene.launch('WorldMapScene');
    }
  }

  updateAnimation() {
    const prefix = this.constructor.name.toLowerCase(); // 'pip' or 'rummy'

    if (this.isAttacking) {
      this.anims.play(`${prefix}-attack-${this.facing}`, true);
    } else if (this.isRolling) {
      this.anims.play(`${prefix}-roll`, true);
    } else if (this.isMoving) {
      this.anims.play(`${prefix}-walk-${this.facing}`, true);
    } else {
      this.anims.play(`${prefix}-idle-${this.facing}`, true);
    }
  }

  attack() {
    this.isAttacking = true;
    this.canAttack = false;
    this.setVelocity(0, 0);

    // Create attack hitbox based on facing direction
    const hitboxOffsets = {
      up: { x: 0, y: -this.attackRange },
      down: { x: 0, y: this.attackRange },
      left: { x: -this.attackRange, y: 0 },
      right: { x: this.attackRange, y: 0 }
    };

    const offset = hitboxOffsets[this.facing];
    const hitbox = this.scene.add.rectangle(
      this.x + offset.x,
      this.y + offset.y,
      this.attackRange,
      this.attackRange,
      0xff0000,
      0
    );

    this.scene.physics.add.existing(hitbox);
    hitbox.body.setAllowGravity(false);

    // Check collision with enemies
    this.scene.physics.add.overlap(hitbox, this.scene.enemies, (hitbox, enemy) => {
      if (enemy.takeDamage) {
        enemy.takeDamage(this.attackDamage, this);
      }
    });

    // Visual sword slash effect
    this.createSlashEffect();

    // Play sound
    this.scene.sound.play('sword-slash', { volume: 0.3 });

    // End attack after animation
    this.scene.time.delayedCall(300, () => {
      this.isAttacking = false;
      hitbox.destroy();
    });

    // Attack cooldown
    this.scene.time.delayedCall(this.attackCooldown, () => {
      this.canAttack = true;
    });
  }

  createSlashEffect() {
    const slashOffsets = {
      up: { x: 0, y: -20, angle: 0 },
      down: { x: 0, y: 20, angle: 180 },
      left: { x: -20, y: 0, angle: -90 },
      right: { x: 20, y: 0, angle: 90 }
    };

    const offset = slashOffsets[this.facing];
    const slash = this.scene.add.arc(
      this.x + offset.x,
      this.y + offset.y,
      16,
      0,
      180,
      false,
      0xffffff
    );
    slash.setStrokeStyle(3, 0xffffff);
    slash.setAngle(offset.angle);
    slash.setDepth(DEPTHS.EFFECTS);

    this.scene.tweens.add({
      targets: slash,
      alpha: 0,
      scaleX: 1.5,
      scaleY: 1.5,
      duration: 200,
      onComplete: () => slash.destroy()
    });
  }

  roll() {
    this.isRolling = true;
    this.canRoll = false;
    this.isInvulnerable = true;

    // Get roll direction based on movement or facing
    const rollDirections = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    const direction = rollDirections[this.facing];
    this.setVelocity(
      direction.x * this.rollSpeed,
      direction.y * this.rollSpeed
    );

    // Create dust trail effect
    this.createDustTrail();

    // End roll
    this.scene.time.delayedCall(this.rollDuration, () => {
      this.isRolling = false;
      this.setVelocity(0, 0);
    });

    // End invulnerability slightly after roll ends
    this.scene.time.delayedCall(this.rollDuration + 100, () => {
      this.isInvulnerable = false;
    });

    // Roll cooldown
    this.scene.time.delayedCall(this.rollDuration + 500, () => {
      this.canRoll = true;
    });
  }

  createDustTrail() {
    const trailTimer = this.scene.time.addEvent({
      delay: 50,
      callback: () => {
        const dust = this.scene.add.circle(this.x, this.y, 4, 0xd2b48c, 0.6);
        dust.setDepth(DEPTHS.GROUND);
        
        this.scene.tweens.add({
          targets: dust,
          alpha: 0,
          scale: 0.5,
          duration: 300,
          onComplete: () => dust.destroy()
        });
      },
      repeat: this.rollDuration / 50
    });
  }

  useItem() {
    // Override in child classes or delegate to ItemSystem
    if (this.scene.itemSystem) {
      this.scene.itemSystem.useItem(this.equippedItem, this);
    }
  }

  takeDamage(amount, source) {
    if (this.isInvulnerable || !this.isAlive) return;

    this.health -= amount;
    this.isInvulnerable = true;

    // Visual feedback
    this.setTint(0xff0000);
    this.scene.cameras.main.shake(200, 0.005);
    this.scene.sound.play('player-hurt', { volume: 0.4 });

    // Knockback
    if (source) {
      const angle = Phaser.Math.Angle.Between(source.x, source.y, this.x, this.y);
      this.setVelocity(
        Math.cos(angle) * GAME_CONSTANTS.KNOCKBACK_FORCE,
        Math.sin(angle) * GAME_CONSTANTS.KNOCKBACK_FORCE
      );
    }

    // Flash effect
    this.flashTimer = this.scene.time.addEvent({
      delay: 100,
      callback: () => {
        this.setTint(this.tintTopLeft === 0xffffff ? 0xff0000 : 0xffffff);
      },
      repeat: 8
    });

    // End invulnerability
    this.scene.time.delayedCall(GAME_CONSTANTS.INVULNERABILITY_DURATION, () => {
      this.isInvulnerable = false;
      this.clearTint();
      if (this.flashTimer) {
        this.flashTimer.remove();
      }
    });

    // Update UI
    this.scene.events.emit('playerHealthChanged', this.health, this.maxHealth);

    // Update game data
    window.gameData.playerStats.health = this.health;

    // Check death
    if (this.health <= 0) {
      this.die();
    }
  }

  heal(amount) {
    this.health = Math.min(this.health + amount, this.maxHealth);
    this.scene.events.emit('playerHealthChanged', this.health, this.maxHealth);
    this.scene.sound.play('heal', { volume: 0.3 });
    
    // Update game data
    window.gameData.playerStats.health = this.health;
  }

  die() {
    this.isAlive = false;
    this.setVelocity(0, 0);
    
    // Death animation
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      angle: 360,
      duration: 1000,
      onComplete: () => {
        this.scene.time.delayedCall(1000, () => {
          this.scene.scene.start('GameOverScene');
        });
      }
    });
  }

  equipItem(itemKey) {
    this.equippedItem = itemKey;
    this.scene.events.emit('itemEquipped', itemKey);
  }

  addItem(itemKey) {
    if (!window.gameData.inventory.items.includes(itemKey)) {
      window.gameData.inventory.items.push(itemKey);
      this.scene.sound.play('item-get', { volume: 0.5 });
    }
  }

  increaseMaxHealth(amount = 2) {
    this.maxHealth += amount;
    this.health = this.maxHealth;
    window.gameData.playerStats.maxHealth = this.maxHealth;
    window.gameData.playerStats.health = this.health;
    this.scene.events.emit('playerHealthChanged', this.health, this.maxHealth);
  }
}

File: src/entities/Pip.js
javascriptimport Player from './Player.js';
import { GAME_CONSTANTS, DEPTHS } from '../config.js';

export default class Pip extends Player {
  constructor(scene, x, y) {
    super(scene, x, y, 'pip-idle-down');

    // Pip-specific stats
    this.speed = GAME_CONSTANTS.PIP.SPEED;
    this.attackDamage = GAME_CONSTANTS.PIP.ATTACK_DAMAGE;
    this.attackRange = GAME_CONSTANTS.PIP.ATTACK_RANGE;
    this.maxHealth = GAME_CONSTANTS.PIP.MAX_HEALTH;
    this.health = GAME_CONSTANTS.PIP.MAX_HEALTH;
    
    // Crumb Dash ability
    this.dashSpeed = GAME_CONSTANTS.PIP.DASH_SPEED;
    this.dashDuration = GAME_CONSTANTS.PIP.DASH_DURATION;
    this.dashCooldown = GAME_CONSTANTS.PIP.DASH_COOLDOWN;
    this.canDash = true;
    this.isDashing = false;

    // Additional input for dash
    this.dashKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
  }

  update(time, delta) {
    if (!this.isAlive) return;

    // Check for dash input
    if (Phaser.Input.Keyboard.JustDown(this.dashKey) && this.canDash && !this.isAttacking) {
      this.dash();
      return; // Don't process other movement during dash
    }

    if (this.isAttacking || this.isRolling || this.isDashing) {
      return;
    }

    this.handleMovement();
    this.handleActions();
    this.updateAnimation();
  }

  dash() {
    this.isDashing = true;
    this.canDash = false;

    // Dash in facing direction
    const dashDirections = {
      up: { x: 0, y: -1 },
      down: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    };

    const direction = dashDirections[this.facing];
    this.setVelocity(
      direction.x * this.dashSpeed,
      direction.y * this.dashSpeed
    );

    // Visual trail effect
    this.createDashTrail();

    // Play sound
    this.scene.sound.play('sword-slash', { volume: 0.2, rate: 1.5 });

    // End dash
    this.scene.time.delayedCall(this.dashDuration, () => {
      this.isDashing = false;
      this.setVelocity(0, 0);
    });

    // Dash cooldown
    this.scene.time.delayedCall(this.dashCooldown, () => {
      this.canDash = true;
    });
  }

  createDashTrail() {
    const trailTimer = this.scene.time.addEvent({
      delay: 30,
      callback: () => {
        const trail = this.scene.add.sprite(this.x, this.y, this.texture.key, this.frame.name);
        trail.setAlpha(0.5);
        trail.setTint(0xffff00);
        trail.setDepth(DEPTHS.PLAYER - 1);

        this.scene.tweens.add({
          targets: trail,
          alpha: 0,
          duration: 200,
          onComplete: () => trail.destroy()
        });
      },
      repeat: this.dashDuration / 30
    });
  }

  updateAnimation() {
    if (this.isDashing) {
      this.anims.play('pip-roll', true);
    } else if (this.isAttacking) {
      this.anims.play(`pip-attack-${this.facing}`, true);
    } else if (this.isRolling) {
      this.anims.play('pip-roll', true);
    } else if (this.isMoving) {
      this.anims.play(`pip-walk-${this.facing}`, true);
    } else {
      this.anims.play(`pip-idle-${this.facing}`, true);
    }
  }

  getDashCooldownPercent() {
    if (this.canDash) return 100;
    // Calculate based on time remaining
    return 50; // Placeholder
  }
}

File: src/entities/Rummy.js
javascriptimport Player from './Player.js';
import { GAME_CONSTANTS, DEPTHS } from '../config.js';

export default class Rummy extends Player {
  constructor(scene, x, y) {
    super(scene, x, y, 'rummy-idle-down');

    // Rummy-specific stats
    this.speed = GAME_CONSTANTS.RUMMY.SPEED;
    this.attackDamage = GAME_CONSTANTS.RUMMY.ATTACK_DAMAGE;
    this.attackRange = GAME_CONSTANTS.RUMMY.ATTACK_RANGE;
    this.maxHealth = GAME_CONSTANTS.RUMMY.MAX_HEALTH;
    this.health = GAME_CONSTANTS.RUMMY.MAX_HEALTH;
    this.damageReduction = GAME_CONSTANTS.RUMMY.DAMAGE_REDUCTION;
    
    // Barrel Spin ability
    this.spinDamage = GAME_CONSTANTS.RUMMY.SPIN_DAMAGE;
    this.spinDuration = GAME_CONSTANTS.RUMMY.SPIN_DURATION;
    this.spinCooldown = GAME_CONSTANTS.RUMMY.SPIN_COOLDOWN;
    this.canSpin = true;
    this.isSpinning = false;

    // Additional input for spin
    this.spinKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    
    // Larger body for Rummy
    this.body.setSize(24, 24);
    this.body.setOffset(12, 24);
  }

  update(time, delta) {
    if (!this.isAlive) return;

    // Check for spin input
    if (Phaser.Input.Keyboard.JustDown(this.spinKey) && this.canSpin && !this.isAttacking) {
      this.spin();
      return;
    }

    if (this.isAttacking || this.isRolling || this.isSpinning) {
      return;
    }

    this.handleMovement();
    this.handleActions();
    this.updateAnimation();
  }

  spin() {
    this.isSpinning = true;
    this.canSpin = false;
    this.setVelocity(0, 0);

    // Create spinning hitbox that follows player
    const spinHitbox = this.scene.add.circle(this.x, this.y, 40, 0xff0000, 0);
    this.scene.physics.add.existing(spinHitbox);
    spinHitbox.body.setAllowGravity(false);
    spinHitbox.setDepth(DEPTHS.EFFECTS);

    // Track enemies already hit to prevent multiple hits
    const hitEnemies = new Set();

    // Visual spinning effect
    const spinEffect = this.scene.add.circle(this.x, this.y, 40, 0x8b4513, 0.3);
    spinEffect.setDepth(DEPTHS.EFFECTS);

    // Update hitbox position to follow player
    const updateTimer = this.scene.time.addEvent({
      delay: 50,
      callback: () => {
        spinHitbox.setPosition(this.x, this.y);
        spinEffect.setPosition(this.x, this.y);

        // Check collision with enemies
        this.scene.physics.overlap(spinHitbox, this.scene.enemies, (hitbox, enemy) => {
          if (!hitEnemies.has(enemy) && enemy.takeDamage) {
            enemy.takeDamage(this.spinDamage, this);
            hitEnemies.add(enemy);
          }
        });
      },
      loop: true
    });

    // Animate spin effect
    this.scene.tweens.add({
      targets: spinEffect,
      scaleX: 1.2,
      scaleY: 1.2,
      alpha: 0.1,
      duration: this.spinDuration,
      yoyo: true
    });

    // Play sound
    this.scene.sound.play('sword-slash', { volume: 0.4, rate: 0.8 });

    // End spin
    this.scene.time.delayedCall(this.spinDuration, () => {
      this.isSpinning = false;
      spinHitbox.destroy();
      spinEffect.destroy();
      updateTimer.remove();
    });

    // Spin cooldown
    this.scene.time.delayedCall(this.spinCooldown, () => {
      this.canSpin = true;
    });
  }

  takeDamage(amount, source) {
    // Apply damage reduction
    const reducedDamage = Math.floor(amount * this.damageReduction);
    super.takeDamage(reducedDamage, source);
  }

  updateAnimation() {
    if (this.isSpinning) {
      this.anims.play('rummy-spin', true);
    } else if (this.isAttacking) {
      this.anims.play(`rummy-attack-${this.facing}`, true);
    } else if (this.isRolling) {
      this.anims.play('rummy-spin', true); // Use spin animation for roll
    } else if (this.isMoving) {
      this.anims.play(`rummy-walk-${this.facing}`, true);
    } else {
      this.anims.play(`rummy-idle-${this.facing}`, true);
    }
  }

  getSpinCooldownPercent() {
    if (this.canSpin) return 100;
    // Calculate based on time remaining
    return 50; // Placeholder
  }
}

SECTION 7: ENEMY & COMBAT SYSTEMS
File: src/entities/Enemy.js
javascriptimport Phaser from 'phaser';
import { DEPTHS } from '../config.js';

export default class Enemy extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, spriteKey) {
    super(scene, x, y, spriteKey);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(DEPTHS.ENEMIES);
    this.body.setSize(24, 24);

    // Stats
    this.health = 20;
    this.maxHealth = 20;
    this.contactDamage = 10;
    this.isAlive = true;
    this.speed = 50;
    this.detectionRange = 150;
    this.attackRange = 32;
    
    // AI state
    this.state = 'idle'; // idle, patrol, chase, attack
    this.target = null;
    
    // Patrol
    this.patrolPoints = [];
    this.currentPatrolIndex = 0;
    this.patrolWaitTime = 2000;
    
    this.setCollideWorldBounds(true);
  }

  update(time, delta) {
    if (!this.isAlive) return;
    
    this.updateAI(time, delta);
  }

  updateAI(time, delta) {
    const player = this.scene.player;
    if (!player || !player.isAlive) return;

    const distanceToPlayer = Phaser.Math.Distance.Between(
      this.x, this.y,
      player.x, player.y
    );

    // State machine
    if (distanceToPlayer < this.attackRange) {
      this.state = 'attack';
      this.attackPlayer(player);
    } else if (distanceToPlayer < this.detectionRange) {
      this.state = 'chase';
      this.chasePlayer(player);
    } else {
      this.state = 'patrol';
      this.patrol();
    }
  }

  patrol() {
    // Simple back-and-forth movement
    // Override in child classes for more complex patrol
    if (!this.patrolDirection) {
      this.patrolDirection = 1;
    }

    this.setVelocityX(this.speed * this.patrolDirection);

    // Change direction randomly
    if (Math.random() < 0.01) {
      this.patrolDirection *= -1;
    }
  }

  chasePlayer(player) {
    // Move toward player
    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
    this.setVelocity(
      Math.cos(angle) * this.speed,
      Math.sin(angle) * this.speed
    );
  }

  attackPlayer(player) {
    // Stop moving
    this.setVelocity(0, 0);
    
    // Basic contact damage handled by collision in GameScene
    // Override for special attack behaviors
  }

  takeDamage(amount, source) {
    if (!this.isAlive) return;

    this.health -= amount;
    
    // Visual feedback
    this.setTint(0xff0000);
    this.scene.sound.play('hit', { volume: 0.3 });

    // Knockback
    if (source) {
      const angle = Phaser.Math.Angle.Between(source.x, source.y, this.x, this.y);
      this.setVelocity(
        Math.cos(angle) * 150,
        Math.sin(angle) * 150
      );
    }

    this.scene.time.delayedCall(100, () => {
      this.clearTint();
    });

    if (this.health <= 0) {
      this.die();
    }
  }

  die() {
    this.isAlive = false;
    this.setVelocity(0, 0);
    
    // Play death sound
    this.scene.sound.play('enemy-die', { volume: 0.3 });
    
    // Drop loot
    this.dropLoot();
    
    // Death animation
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      scaleX: 1.3,
      scaleY: 0.7,
      angle: 90,
      duration: 400,
      onComplete: () => {
        this.destroy();
      }
    });
  }

  dropLoot() {
    // Random chance to drop collectibles
    const roll = Math.random();
    
    if (roll < 0.3) {
      // Drop crumb crystal
      this.dropCrumbCrystal(10);
    }
    
    if (roll < 0.05) {
      // 5% chance for heart
      this.dropHeart();
    }
  }

  dropCrumbCrystal(value) {
    const crystal = this.scene.add.circle(this.x, this.y, 6, 0xffd700);
    this.scene.physics.add.existing(crystal);
    crystal.body.setVelocity(
      Phaser.Math.Between(-50, 50),
      -100
    );
    crystal.setDepth(DEPTHS.ITEMS);
    
    crystal.value = value;
    crystal.collect = (player) => {
      window.gameData.playerStats.crumbCrystals += crystal.value;
      this.scene.sound.play('item-get', { volume: 0.3 });
      crystal.destroy();
    };
    
    this.scene.collectibles.add(crystal);
    
    // Auto-collect after landing
    this.scene.time.delayedCall(500, () => {
      crystal.body.setVelocity(0, 0);
    });
  }

  dropHeart() {
    const heart = this.scene.add.image(this.x, this.y, 'heart-full');
    heart.setScale(0.5);
    this.scene.physics.add.existing(heart);
    heart.body.setVelocity(
      Phaser.Math.Between(-50, 50),
      -100
    );
    heart.setDepth(DEPTHS.ITEMS);
    
    heart.collect = (player) => {
      player.heal(2); // Heal 1 heart (2 HP)
      heart.destroy();
    };
    
    this.scene.collectibles.add(heart);
    
    this.scene.time.delayedCall(500, () => {
      heart.body.setVelocity(0, 0);
    });
  }
}

File: src/entities/StaleSentry.js
javascriptimport Enemy from './Enemy.js';

export default class StaleSentry extends Enemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'stale-sentry');

    // Sentry-specific stats
    this.health = 30;
    this.maxHealth = 30;
    this.contactDamage = 10;
    this.speed = 50;
    this.detectionRange = 120;
    this.attackRange = 40;
    
    // Attack behavior
    this.canAttack = true;
    this.attackCooldown = 2000;
    this.isAttacking = false;
    
    // Patrol
    this.patrolDistance = 100;
    this.startX = x;
    this.patrolDirection = 1;

    this.anims.play('sentry-idle', true);
  }

  updateAI(time, delta) {
    const player = this.scene.player;
    if (!player || !player.isAlive) {
      this.patrol();
      return;
    }

    const distanceToPlayer = Phaser.Math.Distance.Between(
      this.x, this.y,
      player.x, player.y
    );

    if (distanceToPlayer < this.attackRange && this.canAttack) {
      this.attackPlayer(player);
    } else if (distanceToPlayer < this.detectionRange) {
      this.chasePlayer(player);
    } else {
      this.patrol();
    }
  }

  patrol() {
    if (this.isAttacking) return;

    // Patrol back and forth from starting position
    const distanceFromStart = this.x - this.startX;
    
    if (Math.abs(distanceFromStart) > this.patrolDistance) {
      this.patrolDirection *= -1;
    }
    
    this.setVelocityX(this.speed * this.patrolDirection);
    this.setVelocityY(0);
    
    this.setFlipX(this.patrolDirection < 0);
    this.anims.play('sentry-walk', true);
  }

  chasePlayer(player) {
    if (this.isAttacking) return;

    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
    this.setVelocity(
      Math.cos(angle) * this.speed * 1.5,
      Math.sin(angle) * this.speed * 1.5
    );
    
    this.setFlipX(player.x < this.x);
    this.anims.play('sentry-walk', true);
  }

  attackPlayer(player) {
    this.isAttacking = true;
    this.canAttack = false;
    this.setVelocity(0, 0);

    // Play attack animation
    this.anims.play('sentry-idle', true);

    // Wind-up
    this.scene.time.delayedCall(400, () => {
      // Lunge attack
      const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
      this.setVelocity(
        Math.cos(angle) * 200,
        Math.sin(angle) * 200
      );

      // Check hit after lunge
      this.scene.time.delayedCall(200, () => {
        const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (distance < this.attackRange) {
          player.takeDamage(this.contactDamage, this);
        }
        
        this.setVelocity(0, 0);
        this.isAttacking = false;
      });
    });

    // Attack cooldown
    this.scene.time.delayedCall(this.attackCooldown, () => {
      this.canAttack = true;
    });
  }
}

File: src/entities/MoldSlime.js
javascriptimport Enemy from './Enemy.js';

export default class MoldSlime extends Enemy {
  constructor(scene, x, y) {
    super(scene, x, y, 'mold-slime');

    // Slime-specific stats
    this.health = 15;
    this.maxHealth = 15;
    this.contactDamage = 8;
    this.speed = 30;
    this.detectionRange = 100;
    
    // Slime behavior - slow but persistent
    this.jumpInterval = 2000;
    this.jumpForce = 150;
    
    this.body.setSize(20, 16);
    this.body.setOffset(6, 8);

    this.anims.play('slime-idle', true);
    
    // Start jump timer
    this.startJumping();
  }

  startJumping() {
    this.jumpTimer = this.scene.time.addEvent({
      delay: this.jumpInterval,
      callback: () => this.jump(),
      loop: true
    });
  }

  jump() {
    if (!this.isAlive) return;

    const player = this.scene.player;
    if (!player) {
      // Random jump
      const angle = Math.random() * Math.PI * 2;
      this.setVelocity(
        Math.cos(angle) * this.jumpForce,
        Math.sin(angle) * this.jumpForce
      );
      return;
    }

    // Jump toward player
    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
    this.setVelocity(
      Math.cos(angle) * this.jumpForce,
      Math.sin(angle) * this.jumpForce
    );

    // Scale effect for jump
    this.scene.tweens.add({
      targets: this,
      scaleY: 1.2,
      duration: 100,
      yoyo: true
    });
  }

  updateAI(time, delta) {
    // Slimes don't actively chase, they just jump periodically
    // Velocity naturally decelerates due to friction
    
    // Face player if nearby
    const player = this.scene.player;
    if (player) {
      const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
      if (distance < this.detectionRange) {
        this.setFlipX(player.x < this.x);
      }
    }
  }

  die() {
    if (this.jumpTimer) {
      this.jumpTimer.remove();
    }
    super.die();
  }
}

SECTION 8: BOSS IMPLEMENTATIONS
File: src/entities/Boss.js
javascriptimport Phaser from 'phaser';
import { DEPTHS } from '../config.js';

export default class Boss extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, spriteKey) {
    super(scene, x, y, spriteKey);

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setDepth(DEPTHS.ENEMIES);
    this.setImmovable(true);

    // Boss stats
    this.health = 300;
    this.maxHealth = 300;
    this.contactDamage = 20;
    this.isAlive = true;
    this.isBoss = true;
    
    // Phase system
    this.phase = 1;
    this.maxPhase = 3;
    
    // State
    this.state = 'idle';
    this.canAct = true;
    
    // Create health bar
    this.createHealthBar();
  }

  createHealthBar() {
    const barWidth = 400;
    const barHeight = 24;
    
    // Background
    this.healthBarBg = this.scene.add.rectangle(
      this.scene.cameras.main.centerX,
      60,
      barWidth,
      barHeight,
      0x000000
    );
    this.healthBarBg.setScrollFactor(0);
    this.healthBarBg.setDepth(DEPTHS.UI);
    this.healthBarBg.setStrokeStyle(2, 0xffa500);
    
    // Fill
    this.healthBarFill = this.scene.add.rectangle(
      this.scene.cameras.main.centerX - barWidth / 2,
      60,
      barWidth,
      barHeight,
      0xff0000
    );
    this.healthBarFill.setOrigin(0, 0.5);
    this.healthBarFill.setScrollFactor(0);
    this.healthBarFill.setDepth(DEPTHS.UI + 1);
    
    // Name text
    this.healthBarText = this.scene.add.text(
      this.scene.cameras.main.centerX,
      30,
      this.bossName || 'BOSS',
      { 
        font: 'bold 24px monospace', 
        fill: '#ffa500',
        stroke: '#000000',
        strokeThickness: 4
      }
    );
    this.healthBarText.setOrigin(0.5);
    this.healthBarText.setScrollFactor(0);
    this.healthBarText.setDepth(DEPTHS.UI + 2);
  }

  updateHealthBar() {
    const percent = this.health / this.maxHealth;
    this.healthBarFill.setScale(percent, 1);
    
    // Change color based on health
    if (percent > 0.6) {
      this.healthBarFill.setFillStyle(0xff0000);
    } else if (percent > 0.3) {
      this.healthBarFill.setFillStyle(0xff8800);
    } else {
      this.healthBarFill.setFillStyle(0xffff00);
    }
  }

  takeDamage(amount, source) {
    if (!this.isAlive) return;

    this.health -= amount;
    this.updateHealthBar();
    
    // Visual feedback
    this.setTint(0xff0000);
    this.scene.sound.play('hit', { volume: 0.5 });
    this.scene.cameras.main.shake(100, 0.003);

    this.scene.time.delayedCall(100, () => {
      this.clearTint();
    });

    // Check for phase transitions
    this.checkPhaseTransition();

    if (this.health <= 0) {
      this.die();
    }
  }

  checkPhaseTransition() {
    const healthPercent = this.health / this.maxHealth;
    const phaseThreshold = 1 / this.maxPhase;
    
    const newPhase = Math.ceil((1 - healthPercent) / phaseThreshold) + 1;
    
    if (newPhase > this.phase && newPhase <= this.maxPhase) {
      this.phase = newPhase;
      this.onPhaseChange(newPhase);
    }
  }

  onPhaseChange(newPhase) {
    // Override in child classes
    console.log(`Boss entered phase ${newPhase}`);
    
    // Flash effect
    this.scene.cameras.main.flash(500, 255, 100, 100);
  }

  die() {
    this.isAlive = false;
    this.setVelocity(0, 0);
    
    // Stop all boss timers
    if (this.attackTimer) this.attackTimer.remove();
    
    // Play death animation
    this.scene.tweens.add({
      targets: this,
      alpha: 0,
      scaleX: 1.5,
      scaleY: 0.5,
      duration: 2000,
      onComplete: () => {
        this.destroy();
        this.onDefeat();
      }
    });
    
    // Remove health bar
    if (this.healthBarBg) this.healthBarBg.destroy();
    if (this.healthBarFill) this.healthBarFill.destroy();
    if (this.healthBarText) this.healthBarText.destroy();
  }

  onDefeat() {
    // Override in child classes for post-defeat events
    this.dropBossLoot();
    
    // Victory delay
    this.scene.time.delayedCall(3000, () => {
      this.scene.onBossDefeated();
    });
  }

  dropBossLoot() {
    // Drop Spice Rune
    const rune = this.scene.add.star(this.x, this.y - 50, 5, 15, 30, 0x9370db);
    this.scene.physics.add.existing(rune);
    rune.body.setAllowGravity(false);
    rune.setDepth(DEPTHS.ITEMS);
    
    rune.collect = (player) => {
      window.gameData.playerStats.spiceRunes += 1;
      this.scene.sound.play('item-get', { volume: 0.6 });
      
      // Show message
      this.scene.showMessage('Spice Rune Obtained!');
      rune.destroy();
    };
    
    this.scene.collectibles.add(rune);
    
    // Floating animation
    this.scene.tweens.add({
      targets: rune,
      y: rune.y - 10,
      duration: 1000,
      yoyo: true,
      repeat: -1
    });
    
    // Drop crystals
    for (let i = 0; i < 15; i++) {
      this.scene.time.delayedCall(i * 100, () => {
        const crystal = this.scene.add.circle(
          this.x + Phaser.Math.Between(-50, 50),
          this.y,
          8,
          0xffd700
        );
        this.scene.physics.add.existing(crystal);
        crystal.body.setVelocity(
          Phaser.Math.Between(-150, 150),
          -200
        );
        crystal.setDepth(DEPTHS.ITEMS);
        
        crystal.value = 50;
        crystal.collect = (player) => {
          window.gameData.playerStats.crumbCrystals += crystal.value;
          this.scene.sound.play('item-get', { volume: 0.3 });
          crystal.destroy();
        };
        
        this.scene.collectibles.add(crystal);
      });
    }
    
    // Drop Heart Container
    const heartContainer = this.scene.add.image(this.x, this.y + 50, 'heart-full');
    heartContainer.setScale(1.2);
    this.scene.physics.add.existing(heartContainer);
    heartContainer.body.setAllowGravity(false);
    heartContainer.setDepth(DEPTHS.ITEMS);
    
    heartContainer.collect = (player) => {
      player.increaseMaxHealth(2);
      this.scene.sound.play('item-get', { volume: 0.6 });
      this.scene.showMessage('Heart Container Obtained!');
      heartContainer.destroy();
    };
    
    this.scene.collectibles.add(heartContainer);
    
    this.scene.tweens.add({
      targets: heartContainer,
      y: heartContainer.y - 10,
      duration: 1000,
      yoyo: true,
      repeat: -1
    });
  }
}

File: src/entities/BrinebornBulwark.js
javascriptimport Boss from './Boss.js';

export default class BrinebornBulwark extends Boss {
  constructor(scene, x, y) {
    super(scene, x, y, 'brineborn-bulwark');

    this.bossName = 'BRINEBORN BULWARK';
    this.health = 300;
    this.maxHealth = 300;
    this.contactDamage = 20;
    this.maxPhase = 2;
    
    this.body.setSize(80, 80);
    
    // Update health bar
    this.updateHealthBar();
    
    // Start AI
    this.startBossAI();
  }

  startBossAI() {
    this.attackTimer = this.scene.time.addEvent({
      delay: 3000,
      callback: () => this.chooseAttack(),
      loop: true
    });
  }

  chooseAttack() {
    if (!this.isAlive || this.state === 'attacking') return;
    
    const attacks = ['groundSlam', 'barrelToss', 'charge'];
    
    if (this.phase >= 2) {
      attacks.push('saltSpray');
    }
    
    const attack = Phaser.Utils.Array.GetRandom(attacks);
    this[attack]();
  }

  groundSlam() {
    this.state = 'attacking';
    
    // Wind-up animation - rise up
    this.scene.tweens.add({
      targets: this,
      y: this.y - 50,
      duration: 800,
      ease: 'Power2',
      onComplete: () => {
        // Impact - slam down
        this.scene.tweens.add({
          targets: this,
          y: this.y + 50,
          duration: 200,
          ease: 'Power2',
          onComplete: () => {
            this.createShockwave();
            this.state = 'idle';
          }
        });
      }
    });
  }

  createShockwave() {
    const player = this.scene.player;
    
    // Visual shockwave
    const wave1 = this.scene.add.circle(this.x, this.y + 40, 50, 0x4169e1, 0.5);
    const wave2 = this.scene.add.circle(this.x, this.y + 40, 50, 0x4169e1, 0.5);
    
    this.scene.tweens.add({
      targets: wave1,
      radius: 200,
      alpha: 0,
      duration: 800,
      onComplete: () => wave1.destroy()
    });
    
    this.scene.time.delayedCall(200, () => {
      this.scene.tweens.add({
        targets: wave2,
        radius: 200,
        alpha: 0,
        duration: 800,
        onComplete: () => wave2.destroy()
      });
    });
    
    // Damage player if in range
    const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
    if (distance < 200) {
      player.takeDamage(25, this);
    }
    
    // Camera shake
    this.scene.cameras.main.shake(400, 0.02);
    this.scene.sound.play('hit', { volume: 0.6 });
  }

  barrelToss() {
    this.state = 'attacking';
    
    const player = this.scene.player;
    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
    
    // Create barrel projectile
    const barrel = this.scene.add.circle(this.x, this.y - 20, 16, 0x8b4513);
    this.scene.physics.add.existing(barrel);
    
    barrel.body.setVelocity(
      Math.cos(angle) * 300,
      Math.sin(angle) * 300 - 100
    );
    
    // Explode on impact with ground or after time
    const checkImpact = this.scene.time.addEvent({
      delay: 50,
      callback: () => {
        if (barrel.body.velocity.length() < 50) {
          this.explodeBarrel(barrel);
          checkImpact.remove();
        }
      },
      loop: true
    });
    
    this.scene.time.delayedCall(3000, () => {
      if (barrel.active) {
        this.explodeBarrel(barrel);
        checkImpact.remove();
      }
    });
    
    this.scene.time.delayedCall(1000, () => {
      this.state = 'idle';
    });
  }

  explodeBarrel(barrel) {
    const explosion = this.scene.add.circle(barrel.x, barrel.y, 20, 0xff8c00, 0.7);
    
    this.scene.tweens.add({
      targets: explosion,
      radius: 80,
      alpha: 0,
      duration: 400,
      onComplete: () => explosion.destroy()
    });
    
    // Damage player if in range
    const player = this.scene.player;
    const distance = Phaser.Math.Distance.Between(barrel.x, barrel.y, player.x, player.y);
    
    if (distance < 80) {
      player.takeDamage(20, this);
    }
    
    this.scene.sound.play('hit', { volume: 0.5 });
    barrel.destroy();
  }

  charge() {
    this.state = 'attacking';
    
    const player = this.scene.player;
    const chargeDirection = player.x > this.x ? 1 : -1;
    
    this.setFlipX(chargeDirection < 0);
    
    // Charge across arena
    this.setVelocityX(chargeDirection * 400);
    
    // Check collision with player during charge
    const chargeCollision = this.scene.time.addEvent({
      delay: 50,
      callback: () => {
        const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (distance < 60) {
          player.takeDamage(30, this);
          this.setVelocityX(0);
          this.state = 'idle';
          chargeCollision.remove();
        }
      },
      loop: true
    });
    
    // Stop charge after duration
    this.scene.time.delayedCall(1500, () => {
      this.setVelocityX(0);
      this.state = 'idle';
      chargeCollision.remove();
    });
  }

  saltSpray() {
    this.state = 'attacking';
    
    // Create damaging mist zones
    for (let i = 0; i < 3; i++) {
      const x = this.x + Phaser.Math.Between(-200, 200);
      const y = this.y + Phaser.Math.Between(-50, 50);
      
      const mist = this.scene.add.circle(x, y, 60, 0xb0e0e6, 0.4);
      mist.setDepth(-1);
      
      const mistDamage = this.scene.time.addEvent({
        delay: 500,
        callback: () => {
          const player = this.scene.player;
          const distance = Phaser.Math.Distance.Between(x, y, player.x, player.y);
          if (distance < 60) {
            player.takeDamage(5, this);
          }
        },
        repeat: 5
      });
      
      this.scene.time.delayedCall(3000, () => {
        this.scene.tweens.add({
          targets: mist,
          alpha: 0,
          duration: 500,
          onComplete: () => {
            mist.destroy();
            mistDamage.remove();
          }
        });
      });
    }
    
    this.scene.time.delayedCall(1000, () => {
      this.state = 'idle';
    });
  }

  onPhaseChange(newPhase) {
    super.onPhaseChange(newPhase);
    
    // Speed up attacks
    if (this.attackTimer) {
      this.attackTimer.delay *= 0.8;
    }
    
    // Visual indicator
    this.scene.cameras.main.flash(800, 100, 100, 200);
  }
}

File: src/entities/MarchionessMold.js
javascriptimport Boss from './Boss.js';

export default class MarchionessMold extends Boss {
  constructor(scene, x, y) {
    super(scene, x, y, 'marchioness-mold');

    this.bossName = 'MARCHIONESS OF MOLD';
    this.health = 400;
    this.maxHealth = 400;
    this.contactDamage = 15;
    this.maxPhase = 3;
    
    this.body.setSize(64, 64);
    
    this.updateHealthBar();
    this.startBossAI();
  }

  startBossAI() {
    this.attackTimer = this.scene.time.addEvent({
      delay: 2500,
      callback: () => this.chooseAttack(),
      loop: true
    });
  }

  chooseAttack() {
    if (!this.isAlive || this.state === 'attacking') return;
    
    const attacks = ['jewelBarrage', 'glazeWave', 'summonAdds'];
    
    if (this.phase >= 2) {
      attacks.push('chandelierDrop', 'mirrorImage');
    }
    
    if (this.phase >= 3) {
      attacks.push('corruptionAura', 'dashAttack');
    }
    
    const attack = Phaser.Utils.Array.GetRandom(attacks);
    this[attack]();
  }

  jewelBarrage() {
    this.state = 'attacking';
    
    const player = this.scene.player;
    
    // Fire spread of corrupted gems
    for (let i = -2; i <= 2; i++) {
      const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y) + (i * 0.2);
      
      this.scene.time.delayedCall(i * 100 + 200, () => {
        const gem = this.scene.add.circle(this.x, this.y, 6, 0xff00ff);
        this.scene.physics.add.existing(gem);
        
        gem.body.setVelocity(
          Math.cos(angle) * 250,
          Math.sin(angle) * 250
        );
        
        // Damage player on hit
        this.scene.physics.add.overlap(gem, player, () => {
          player.takeDamage(10, this);
          gem.destroy();
        });
        
        // Auto-destroy after time
        this.scene.time.delayedCall(2000, () => {
          if (gem.active) gem.destroy();
        });
      });
    }
    
    this.scene.time.delayedCall(1000, () => {
      this.state = 'idle';
    });
  }

  glazeWave() {
    this.state = 'attacking';
    
    // Ground-level wave
    const wave = this.scene.add.rectangle(this.x, this.y + 30, 100, 20, 0xffc0cb, 0.7);
    this.scene.physics.add.existing(wave);
    
    const direction = this.scene.player.x > this.x ? 1 : -1;
    wave.body.setVelocityX(direction * 150);
    
    // Damage on contact
    this.scene.physics.add.overlap(wave, this.scene.player, () => {
      this.scene.player.takeDamage(12, this);
      wave.destroy();
    });
    
    // Destroy after traveling
    this.scene.time.delayedCall(2000, () => {
      if (wave.active) wave.destroy();
    });
    
    this.scene.time.delayedCall(800, () => {
      this.state = 'idle';
    });
  }

  summonAdds() {
    this.state = 'attacking';
    
    // Spawn 3 mold slimes
    const MoldSlime = require('./MoldSlime.js').default;
    
    for (let i = 0; i < 3; i++) {
      const offsetX = (i - 1) * 60;
      const slime = new MoldSlime(this.scene, this.x + offsetX, this.y - 50);
      this.scene.enemies.add(slime);
    }
    
    this.scene.time.delayedCall(500, () => {
      this.state = 'idle';
    });
  }

  chandelierDrop() {
    this.state = 'attacking';
    
    // Warning indicators, then drop hazards
    for (let i = 0; i < 4; i++) {
      const x = this.scene.player.x + Phaser.Math.Between(-100, 100);
      const y = this.scene.player.y + Phaser.Math.Between(-100, 100);
      
      // Warning circle
      const warning = this.scene.add.circle(x, y, 30, 0xff0000, 0.3);
      
      this.scene.time.delayedCall(1000, () => {
        warning.destroy();
        
        // Drop chandelier
        const chandelier = this.scene.add.rectangle(x, y, 40, 40, 0xffd700);
        this.scene.physics.add.existing(chandelier);
        
        // Damage on impact
        this.scene.physics.add.overlap(chandelier, this.scene.player, () => {
          this.scene.player.takeDamage(20, this);
          chandelier.destroy();
        });
        
        this.scene.time.delayedCall(500, () => {
          if (chandelier.active) chandelier.destroy();
        });
      });
    }
    
    this.scene.time.delayedCall(1500, () => {
      this.state = 'idle';
    });
  }

  mirrorImage() {
    this.state = 'attacking';
    
    // Create 2 fake clones
    const clone1 = this.scene.add.sprite(this.x - 100, this.y, this.texture.key);
    const clone2 = this.scene.add.sprite(this.x + 100, this.y, this.texture.key);
    
    clone1.setAlpha(0.7);
    clone2.setAlpha(0.7);
    
    // Real boss glows subtly
    this.setTint(0xffaaff);
    
    // Clones and boss move around
    this.scene.tweens.add({
      targets: [this, clone1, clone2],
      x: '+='+Phaser.Math.Between(-50, 50),
      y: '+='+Phaser.Math.Between(-50, 50),
      duration: 2000,
      yoyo: true
    });
    
    this.scene.time.delayedCall(3000, () => {
      clone1.destroy();
      clone2.destroy();
      this.clearTint();
      this.state = 'idle';
    });
  }

  corruptionAura() {
    this.state = 'attacking';
    
    // Damage-over-time field
    const aura = this.scene.add.circle(this.x, this.y, 80, 0x8b008b, 0.4);
    
    const auraDamage = this.scene.time.addEvent({
      delay: 500,
      callback: () => {
        const distance = Phaser.Math.Distance.Between(
          this.x, this.y,
          this.scene.player.x, this.scene.player.y
        );
        if (distance < 80) {
          this.scene.player.takeDamage(8, this);
        }
      },
      repeat: 5
    });
    
    this.scene.time.delayedCall(3000, () => {
      this.scene.tweens.add({
        targets: aura,
        alpha: 0,
        duration: 500,
        onComplete: () => {
          aura.destroy();
          auraDamage.remove();
          this.state = 'idle';
        }
      });
    });
  }

  dashAttack() {
    this.state = 'attacking';
    
    const player = this.scene.player;
    const angle = Phaser.Math.Angle.Between(this.x, this.y, player.x, player.y);
    
    // Rapid dash
    this.setVelocity(
      Math.cos(angle) * 400,
      Math.sin(angle) * 400
    );
    
    // Check collision
    const dashCheck = this.scene.time.addEvent({
      delay: 50,
      callback: () => {
        const distance = Phaser.Math.Distance.Between(this.x, this.y, player.x, player.y);
        if (distance < 50) {
          player.takeDamage(25, this);
          this.setVelocity(0, 0);
          this.state = 'idle';
          dashCheck.remove();
        }
      },
      loop: true
    });
    
    this.scene.time.delayedCall(800, () => {
      this.setVelocity(0, 0);
      this.state = 'idle';
      dashCheck.remove();
    });
  }

  onPhaseChange(newPhase) {
    super.onPhaseChange(newPhase);
    
    if (newPhase === 2) {
      // Arena shrinks
      this.scene.cameras.main.flash(1000, 200, 100, 200);
    }
    
    if (newPhase === 3) {
      // Desperation
      this.attackTimer.delay *= 0.7;
    }
  }
}

SECTION 9: GAME SYSTEMS
File: src/systems/SaveSystem.js
javascriptexport default class SaveSystem {
  constructor(scene) {
    this.scene = scene;
    this.saveKey = 'fructasia_save';
  }

  saveGame() {
    try {
      const saveData = {
        selectedCharacter: window.gameData.selectedCharacter,
        currentRegion: window.gameData.currentRegion,
        playerStats: { ...window.gameData.playerStats },
        inventory: { ...window.gameData.inventory },
        quests: { ...window.gameData.quests },
        unlockedRegions: [...window.gameData.unlockedRegions],
        fastTravelPoints: [...window.gameData.fastTravelPoints],
        gameCompleted: window.gameData.gameCompleted,
        timestamp: Date.now()
      };
      
      localStorage.setItem(this.saveKey, JSON.stringify(saveData));
      console.log('Game saved successfully');
      return true;
    } catch (error) {
      console.error('Failed to save game:', error);
      return false;
    }
  }

  loadGame() {
    try {
      const saveData = localStorage.getItem(this.saveKey);
      if (!saveData) {
        console.log('No save data found');
        return false;
      }
      
      const data = JSON.parse(saveData);
      window.gameData = {
        ...window.gameData,
        ...data
      };
      
      console.log('Game loaded successfully');
      return true;
    } catch (error) {
      console.error('Failed to load game:', error);
      return false;
    }
  }

  deleteSave() {
    try {
      localStorage.removeItem(this.saveKey);
      console.log('Save data deleted');
      return true;
    } catch (error) {
      console.error('Failed to delete save:', error);
      return false;
    }
  }

  hasSaveData() {
    return localStorage.getItem(this.saveKey) !== null;
  }

  autoSave() {
    // Called periodically or at key events
    this.saveGame();
  }
}

File: src/systems/QuestSystem.js
javascriptexport default class QuestSystem {
  constructor(scene) {
    this.scene = scene;
    this.activeQuests = window.gameData.quests || {};
  }

  startQuest(questId) {
    if (this.activeQuests[questId]) {
      console.log('Quest already started:', questId);
      return;
    }
    
    this.activeQuests[questId] = {
      id: questId,
      status: 'in-progress',
      objectives: {},
      startedAt: Date.now()
    };
    
    window.gameData.quests = this.activeQuests;
    this.scene.events.emit('questStarted', questId);
    this.scene.sound.play('menu-select', { volume: 0.5 });
  }

  completeQuest(questId) {
    if (!this.activeQuests[questId]) {
      console.log('Quest not found:', questId);
      return;
    }
    
    this.activeQuests[questId].status = 'completed';
    this.activeQuests[questId].completedAt = Date.now();
    
    window.gameData.quests = this.activeQuests;
    this.scene.events.emit('questCompleted', questId);
    
    // Give rewards
    this.giveQuestRewards(questId);
  }

  updateObjective(questId, objectiveId, progress) {
    if (!this.activeQuests[questId]) return;
    
    this.activeQuests[questId].objectives[objectiveId] = progress;
    window.gameData.quests = this.activeQuests;
    this.scene.events.emit('questObjectiveUpdated', questId, objectiveId, progress);
  }

  isQuestActive(questId) {
    return this.activeQuests[questId]?.status === 'in-progress';
  }

  isQuestCompleted(questId) {
    return this.activeQuests[questId]?.status === 'completed';
  }

  giveQuestRewards(questId) {
    // Define rewards per quest
    const rewards = {
      'main_quest_1': {
        crumbCrystals: 100,
        spiceRunes: 1
      },
      'lost_merchant': {
        crumbCrystals: 50,
        heartPiece: true
      }
    };
    
    const reward = rewards[questId];
    if (!reward) return;
    
    if (reward.crumbCrystals) {
      window.gameData.playerStats.crumbCrystals += reward.crumbCrystals;
    }
    
    if (reward.spiceRunes) {
      window.gameData.playerStats.spiceRunes += reward.spiceRunes;
    }
    
    if (reward.heartPiece) {
      window.gameData.playerStats.heartPieces = (window.gameData.playerStats.heartPieces || 0) + 1;
      
      if (window.gameData.playerStats.heartPieces >= 4) {
        this.scene.player.increaseMaxHealth(2);
        window.gameData.playerStats.heartPieces = 0;
      }
    }
  }
}

SECTION 10: UI COMPONENTS
File: src/ui/HUD.js
javascriptimport { DEPTHS } from '../config.js';
import HealthDisplay from './HealthDisplay.js';
import ItemDisplay from './ItemDisplay.js';

export default class HUD {
  constructor(scene) {
    this.scene = scene;
    this.createHUD();
    
    // Listen for events
    this.scene.events.on('playerHealthChanged', this.updateHealth, this);
    this.scene.events.on('itemEquipped', this.updateEquippedItem, this);
  }

  createHUD() {
    // Health display
    this.healthDisplay = new HealthDisplay(this.scene, 30, 30);
    
    // Item display
    this.itemDisplay = new ItemDisplay(this.scene, this.scene.cameras.main.width - 80, 30);
    
    // Crumb Crystals counter
    this.crystalsText = this.scene.add.text(30, 80, '0', {
      font: 'bold 20px monospace',
      fill: '#ffd700',
      stroke: '#000000',
      strokeThickness: 3
    });
    this.crystalsText.setScrollFactor(0);
    this.crystalsText.setDepth(DEPTHS.UI);
    
    const crystalsIcon = this.scene.add.circle(15, 88, 6, 0xffd700);
    crystalsIcon.setScrollFactor(0);
    crystalsIcon.setDepth(DEPTHS.UI);
    
    // Spice Runes counter
    this.runesText = this.scene.add.text(30, 110, '0', {
      font: 'bold 20px monospace',
      fill: '#9370db',
      stroke: '#000000',
      strokeThickness: 3
    });
    this.runesText.setScrollFactor(0);
    this.runesText.setDepth(DEPTHS.UI);
    
    const runesIcon = this.scene.add.star(15, 118, 5, 6, 12, 0x9370db);
    runesIcon.setScrollFactor(0);
    runesIcon.setDepth(DEPTHS.UI);
    
    // Update initial values
    this.updateCrystals();
    this.updateRunes();
  }

  updateHealth(health, maxHealth) {
    this.healthDisplay.update(health, maxHealth);
  }

  updateEquippedItem(itemKey) {
    this.itemDisplay.updateEquipped(itemKey);
  }

  updateCrystals() {
    this.crystalsText.setText(window.gameData.playerStats.crumbCrystals);
  }

  updateRunes() {
    this.runesText.setText(window.gameData.playerStats.spiceRunes);
  }

  update() {
    // Update counters
    this.updateCrystals();
    this.updateRunes();
  }
}

File: src/ui/HealthDisplay.js
javascriptimport { DEPTHS } from '../config.js';

export default class HealthDisplay {
  constructor(scene, x, y) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    this.hearts = [];
    
    this.create();
  }

  create() {
    // Create heart containers based on max health
    const maxHearts = Math.ceil(window.gameData.playerStats.maxHealth / 2);
    
    for (let i = 0; i < maxHearts; i++) {
      const heart = this.scene.add.image(
        this.x + (i * 24),
        this.y,
        'heart-empty'
      );
      heart.setScrollFactor(0);
      heart.setDepth(DEPTHS.UI);
      heart.setScale(1.2);
      
      this.hearts.push(heart);
    }
    
    this.update(window.gameData.playerStats.health, window.gameData.playerStats.maxHealth);
  }

  update(health, maxHealth) {
    const fullHearts = Math.floor(health / 2);
    const hasHalfHeart = health % 2 === 1;
    
    this.hearts.forEach((heart, index) => {
      if (index < fullHearts) {
        heart.setTexture('heart-full');
      } else if (index === fullHearts && hasHalfHeart) {
        heart.setTexture('heart-half');
      } else {
        heart.setTexture('heart-empty');
      }
    });
    
    // Add more hearts if max health increased
    const maxHearts = Math.ceil(maxHealth / 2);
    if (maxHearts > this.hearts.length) {
      for (let i = this.hearts.length; i < maxHearts; i++) {
        const heart = this.scene.add.image(
          this.x + (i * 24),
          this.y,
          'heart-empty'
        );
        heart.setScrollFactor(0);
        heart.setDepth(DEPTHS.UI);
        heart.setScale(1.2);
        
        this.hearts.push(heart);
      }
    }
  }

  destroy() {
    this.hearts.forEach(heart => heart.destroy());
    this.hearts = [];
  }
}

File: src/ui/ItemDisplay.js
javascriptimport { DEPTHS } from '../config.js';

export default class ItemDisplay {
  constructor(scene, x, y) {
    this.scene = scene;
    this.x = x;
    this.y = y;
    
    this.create();
  }

  create() {
    // Item slot background
    this.slot = this.scene.add.image(this.x, this.y, 'item-slot');
    this.slot.setScrollFactor(0);
    this.slot.setDepth(DEPTHS.UI);
    this.slot.setScale(1.5);
    
    // Equipped item icon (initially empty)
    this.itemIcon = null;
    
    // Item key text
    this.keyText = this.scene.add.text(this.x + 30, this.y, 'X', {
      font: 'bold 16px monospace',
      fill: '#ffffff',
      stroke: '#000000',
      strokeThickness: 3
    });
    this.keyText.setScrollFactor(0);
    this.keyText.setDepth(DEPTHS.UI);
    this.keyText.setOrigin(0, 0.5);
  }

  updateEquipped(itemKey) {
    // Remove old icon
    if (this.itemIcon) {
      this.itemIcon.destroy();
    }
    
    if (!itemKey) return;
    
    // Add new icon
    this.itemIcon = this.scene.add.image(this.x, this.y, itemKey);
    this.itemIcon.setScrollFactor(0);
    this.itemIcon.setDepth(DEPTHS.UI + 1);
    this.itemIcon.setScale(0.8);
  }

  destroy() {
    this.slot.destroy();
    if (this.itemIcon) this.itemIcon.destroy();
    this.keyText.destroy();
  }
}

Due to character limits, I need to continue in another response. Would you like me to continue with:

Section 11: Website Implementation (HTML, CSS, JS files)
Section 12: Asset Specifications
Section 13: Development Phases
Section 14: Testing Checklist

Let me know and I'll continue immediately!yes, continue4:31 PMSECTION 11: WEBSITE IMPLEMENTATION
File: website/index.html
html<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>The Spiced Realms of Fructasia</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <div class="header-content">
      <h1>The Spiced Realms of Fructasia</h1>
      <p class="tagline">An Adventure Through the Crumbling Kingdoms</p>
    </div>
    <nav>
      <a href="#play">Play Game</a>
      <a href="#about">About</a>
      <a href="#characters">Characters</a>
      <a href="guide.html" id="guide-link" class="locked">Guide 🔒</a>
    </nav>
  </header>

  <main>
    <!-- Hero Section -->
    <section id="hero">
      <div class="hero-content">
        <div class="logo-container">
          <h2 class="game-title">THE SPICED REALMS<br>OF FRUCTASIA</h2>
        </div>
        <p class="description">
          Explore an interconnected world of whimsical fruitcake kingdoms, 
          solve puzzles, battle corrupted enemies, and uncover the mystery 
          behind the Great Crumbling.
        </p>
        <a href="#play" class="cta-button">Play Now</a>
      </div>
    </section>

    <!-- Game Embed -->
    <section id="play">
      <h2>Play the Game</h2>
      <div class="game-container">
        <iframe 
          id="game-iframe"
          src="YOUR_REPLIT_URL_HERE" 
          width="1280" 
          height="720" 
          frameborder="0"
          allow="autoplay; fullscreen">
        </iframe>
      </div>
      <div class="controls-info">
        <h3>Controls</h3>
        <div class="controls-grid">
          <div class="control-group">
            <h4>Movement</h4>
            <ul>
              <li><strong>Arrow Keys / WASD:</strong> Move in 8 directions</li>
              <li><strong>C:</strong> Roll/Dodge (grants invulnerability)</li>
            </ul>
          </div>
          <div class="control-group">
            <h4>Combat</h4>
            <ul>
              <li><strong>Z:</strong> Attack with equipped weapon</li>
              <li><strong>Shift:</strong> Special ability (Dash/Spin)</li>
            </ul>
          </div>
          <div class="control-group">
            <h4>Items & Menu</h4>
            <ul>
              <li><strong>X:</strong> Use equipped item</li>
              <li><strong>M:</strong> Open world map</li>
              <li><strong>Space:</strong> Interact with NPCs</li>
              <li><strong>ESC:</strong> Pause menu</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section id="about">
      <h2>About the Game</h2>
      <div class="about-content">
        <p class="intro-text">
          <strong>The Spiced Realms of Fructasia</strong> is a top-down 
          action-adventure game inspired by classic Zelda titles. Play as 
          Pip Pocketloaf or Captain Rummy Nightwave as you explore a vast 
          interconnected world, solve environmental puzzles, battle enemies, 
          and discover ancient secrets.
        </p>
        <div class="features">
          <div class="feature">
            <div class="feature-icon">🗺️</div>
            <h3>Explore</h3>
            <p>Six unique regions filled with secrets, NPCs, and hidden areas. Discover interconnected pathways and unlock fast travel points.</p>
          </div>
          <div class="feature">
            <div class="feature-icon">⚔️</div>
            <h3>Combat</h3>
            <p>Real-time action combat with character-specific abilities. Master dodge rolls, special attacks, and strategic positioning.</p>
          </div>
          <div class="feature">
            <div class="feature-icon">🧩</div>
            <h3>Puzzles</h3>
            <p>Environmental puzzles that require items and character abilities. Use the hookshot, lantern, and more to progress.</p>
          </div>
          <div class="feature">
            <div class="feature-icon">📖</div>
            <h3>Story</h3>
            <p>Uncover the lore of Fructasia through quests, collectible recipe pages, and character interactions.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Characters Section -->
    <section id="characters">
      <h2>Choose Your Hero</h2>
      <div class="characters-grid">
        <div class="character-card pip-card">
          <div class="character-portrait">
            <div class="character-placeholder" style="background: #ffa500;"></div>
          </div>
          <h3>Pip Pocketloaf</h3>
          <p class="character-type">Mini Adventurer</p>
          <p class="character-description">
            Fast and agile, Pip excels at exploration and quick combat. 
            Her Crumb Dash ability lets her cross gaps, evade danger, and 
            move through tight spaces with ease.
          </p>
          <div class="character-stats">
            <div class="stat">
              <span class="stat-label">Speed:</span>
              <div class="stat-bar" style="--value: 100%"></div>
            </div>
            <div class="stat">
              <span class="stat-label">Power:</span>
              <div class="stat-bar" style="--value: 60%"></div>
            </div>
            <div class="stat">
              <span class="stat-label">Defense:</span>
              <div class="stat-bar" style="--value: 40%"></div>
            </div>
          </div>
          <div class="character-abilities">
            <h4>Special Ability</h4>
            <p><strong>Crumb Dash:</strong> Quick horizontal dash with short cooldown</p>
          </div>
        </div>

        <div class="character-card rummy-card">
          <div class="character-portrait">
            <div class="character-placeholder" style="background: #8b4513;"></div>
          </div>
          <h3>Captain Rummy Nightwave</h3>
          <p class="character-type">Rum Cake Captain</p>
          <p class="character-description">
            Powerful and resilient, Rummy deals heavy damage and can 
            withstand more hits. His Barrel Spin attack clears groups of 
            enemies and breaks obstacles.
          </p>
          <div class="character-stats">
            <div class="stat">
              <span class="stat-label">Speed:</span>
              <div class="stat-bar" style="--value: 60%"></div>
            </div>
            <div class="stat">
              <span class="stat-label">Power:</span>
              <div class="stat-bar" style="--value: 100%"></div>
            </div>
            <div class="stat">
              <span class="stat-label">Defense:</span>
              <div class="stat-bar" style="--value: 80%"></div>
            </div>
          </div>
          <div class="character-abilities">
            <h4>Special Ability</h4>
            <p><strong>Barrel Spin:</strong> Spinning attack that damages nearby enemies</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Game Features -->
    <section id="features">
      <h2>Game Features</h2>
      <div class="features-list">
        <div class="feature-item">
          <h3>🌍 Interconnected World</h3>
          <p>Explore six distinct regions that connect seamlessly. Find shortcuts, unlock fast travel, and discover how the kingdoms relate to each other.</p>
        </div>
        <div class="feature-item">
          <h3>🎒 Item-Based Progression</h3>
          <p>Obtain tools like the Hookshot, Lantern, and Compass to access new areas and solve environmental puzzles.</p>
        </div>
        <div class="feature-item">
          <h3>❤️ Heart System</h3>
          <p>Collect Heart Pieces to increase your maximum health. Find them hidden throughout the world or earn them through quests.</p>
        </div>
        <div class="feature-item">
          <h3>📜 Quest System</h3>
          <p>Complete main story quests and optional side quests. Help NPCs, uncover lore, and earn valuable rewards.</p>
        </div>
        <div class="feature-item">
          <h3>💎 Collectibles</h3>
          <p>Gather Crumb Crystals for shop purchases, find Spice Runes to progress the story, and collect 25 Recipe Pages for lore.</p>
        </div>
        <div class="feature-item">
          <h3>👾 Boss Battles</h3>
          <p>Face challenging multi-phase bosses that require strategy, pattern recognition, and skillful execution.</p>
        </div>
      </div>
    </section>

    <!-- Unlock Message -->
    <section id="unlock-guide">
      <div class="unlock-box">
        <h2>🔒 Unlock the Complete Guide</h2>
        <p class="unlock-intro">
          Complete the game to unlock the full strategy guide with:
        </p>
        <ul class="unlock-features">
          <li>Detailed world map with all secrets marked</li>
          <li>Complete walkthrough for every quest</li>
          <li>Item locations and upgrade paths</li>
          <li>Boss strategies and weaknesses</li>
          <li>All 28 Heart Piece locations</li>
          <li>All 25 Recipe Page locations</li>
          <li>Hidden lore and character backstories</li>
          <li>True ending requirements</li>
        </ul>
        <div class="progress-container">
          <p id="unlock-progress">Game Progress: <span id="progress-value">0%</span></p>
          <div class="progress-bar-container">
            <div class="progress-bar" id="progress-bar" style="width: 0%"></div>
          </div>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="footer-content">
      <p>&copy; 2025 The Spiced Realms of Fructasia. A Girtonian Production.</p>
      <p>Based on the Fructasia Mascot Bible</p>
      <div class="footer-links">
        <a href="#about">About</a>
        <a href="#characters">Characters</a>
        <a href="guide.html">Guide</a>
      </div>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>

File: website/guide.html
html<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fructasia - Complete Strategy Guide</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body class="guide-page">
  <header>
    <div class="header-content">
      <h1>Complete Strategy Guide</h1>
      <p class="tagline">The Spiced Realms of Fructasia</p>
    </div>
    <nav>
      <a href="index.html">← Back to Game</a>
    </nav>
  </header>

  <!-- Locked State -->
  <div id="guide-locked" class="guide-locked">
    <div class="locked-message">
      <div class="lock-icon">🔒</div>
      <h2>Strategy Guide Locked</h2>
      <p class="locked-description">Complete the game to unlock this comprehensive guide!</p>
      <div class="progress-display">
        <p>Current Progress: <span id="guide-progress">0%</span></p>
        <div class="progress-bar-container">
          <div class="progress-bar" id="guide-progress-bar" style="width: 0%"></div>
        </div>
      </div>
      <a href="index.html#play" class="cta-button">Play Game</a>
    </div>
  </div>

  <!-- Unlocked Guide Content -->
  <main id="guide-content" class="guide-content hidden">
    <aside class="guide-sidebar">
      <h3>Guide Contents</h3>
      <nav class="guide-nav">
        <a href="#world-overview">World Overview</a>
        <a href="#characters">Character Guides</a>
        <a href="#items">Items & Equipment</a>
        <a href="#quests">Quest Walkthroughs</a>
        <a href="#heart-pieces">Heart Pieces (28)</a>
        <a href="#recipe-pages">Recipe Pages (25)</a>
        <a href="#bosses">Boss Strategies</a>
        <a href="#secrets">Secrets & Tips</a>
        <a href="#true-ending">True Ending</a>
      </nav>
    </aside>

    <article class="guide-main">
      <!-- World Overview -->
      <section id="world-overview">
        <h2>World Overview</h2>
        <div class="world-info">
          <p class="section-intro">
            The Spiced Realms of Fructasia consists of six interconnected regions, 
            each with unique themes, NPCs, enemies, and secrets. Progression is 
            item-gated, requiring you to obtain specific tools to access new areas.
          </p>
        </div>

        <div class="region-list">
          <div class="region-card">
            <h3>1. Sweetport Harbor</h3>
            <p class="region-type">Starting Region • Coastal Town</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> Investigate the Great Crumbling</p>
              <p><strong>Key NPCs:</strong> Sunny Aurelia Crumb, Harbor Master</p>
              <p><strong>Items Required:</strong> None (starter area)</p>
              <p><strong>Collectibles:</strong> 4 Heart Pieces, 3 Recipe Pages</p>
              <p><strong>Boss:</strong> Brineborn Bulwark</p>
            </div>
            <div class="region-connections">
              <p><strong>Connects to:</strong> Gilded Crumb Empire (north)</p>
            </div>
          </div>

          <div class="region-card">
            <h3>2. Gilded Crumb Empire</h3>
            <p class="region-type">Central Hub • Main Kingdom</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> Audience with Grand Duke Brambleton</p>
              <p><strong>Key NPCs:</strong> Grand Duke Brambleton, Regent Icingworth</p>
              <p><strong>Items Required:</strong> None (accessible early)</p>
              <p><strong>Items Found:</strong> Lantern (Capital Hill Library)</p>
              <p><strong>Collectibles:</strong> 6 Heart Pieces, 5 Recipe Pages</p>
            </div>
            <div class="region-connections">
              <p><strong>Connects to:</strong> All other regions (hub)</p>
            </div>
          </div>

          <div class="region-card">
            <h3>3. Spice Towers & Forests</h3>
            <p class="region-type">Northern Wilderness • Puzzle-Heavy</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> The Guild's Secret</p>
              <p><strong>Key NPCs:</strong> Sorcha Panforte, Nessa Pecanstone</p>
              <p><strong>Items Required:</strong> Lantern (for dark areas)</p>
              <p><strong>Items Found:</strong> Hookshot (Spice Caverns), Compass</p>
              <p><strong>Collectibles:</strong> 7 Heart Pieces, 6 Recipe Pages</p>
              <p><strong>Mini-Boss:</strong> Petrified Panforte Guardian</p>
            </div>
          </div>

          <div class="region-card">
            <h3>4. Rum-Navy Archipelagos</h3>
            <p class="region-type">Southern Islands • Water-Based</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> The Rum Oracle's Vision</p>
              <p><strong>Key NPCs:</strong> Island Oracles, Sailors</p>
              <p><strong>Items Required:</strong> Hookshot (to access upper islands)</p>
              <p><strong>Items Found:</strong> Rum Bottle (healing storage)</p>
              <p><strong>Collectibles:</strong> 5 Heart Pieces, 4 Recipe Pages</p>
              <p><strong>Boss:</strong> Marchioness of Mold</p>
            </div>
          </div>

          <div class="region-card">
            <h3>5. Borderlands of Remix</h3>
            <p class="region-type">Eastern Experimental Zone</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> The Remix Rebellion (optional)</p>
              <p><strong>Key NPCs:</strong> Nova Remix Glazewick, Noir Cocoa Crumble</p>
              <p><strong>Items Required:</strong> Lantern, Hookshot</p>
              <p><strong>Items Found:</strong> Crumb Boots (shop purchase, 500 crystals)</p>
              <p><strong>Collectibles:</strong> 3 Heart Pieces, 4 Recipe Pages</p>
            </div>
          </div>

          <div class="region-card">
            <h3>6. The Glacé Citadel</h3>
            <p class="region-type">Final Dungeon • Multi-Floor</p>
            <div class="region-details">
              <p><strong>Main Quest:</strong> The Final Ascent</p>
              <p><strong>Requirements:</strong> All 6 Spice Runes, all major items</p>
              <p><strong>Floors:</strong> 5 floors with puzzles and boss rematches</p>
              <p><strong>Collectibles:</strong> 3 Heart Pieces, 3 Recipe Pages</p>
              <p><strong>Final Boss:</strong> The Fractured Primordial (3 phases)</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Character Guides -->
      <section id="characters">
        <h2>Character Guides</h2>
        
        <div class="character-guide">
          <h3>Pip Pocketloaf - Complete Guide</h3>
          
          <div class="guide-subsection">
            <h4>Starting Stats</h4>
            <ul>
              <li>Health: 3 Hearts (6 HP)</li>
              <li>Attack Damage: 8</li>
              <li>Attack Range: 24 pixels</li>
              <li>Speed: 120 (fastest in game)</li>
              <li>Special: Crumb Dash</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Crumb Dash Ability</h4>
            <p><strong>Activation:</strong> Hold Shift</p>
            <p><strong>Cooldown:</strong> 1 second</p>
            <p><strong>Uses:</strong></p>
            <ul>
              <li>Quick gap crossing (small chasms, broken bridges)</li>
              <li>Emergency escape from enemies</li>
              <li>Pass through certain cracked walls</li>
              <li>Speed boost for time-sensitive puzzles</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Recommended Playstyle</h4>
            <p>
              Pip excels at hit-and-run tactics. Use her speed to strike enemies 
              and retreat before they can counterattack. Her dash makes her ideal 
              for exploring and finding secrets in hard-to-reach places.
            </p>
            <p><strong>Combat Strategy:</strong></p>
            <ul>
              <li>Strike 1-2 times, then dash away</li>
              <li>Use environment to kite enemies</li>
              <li>Dodge roll for invulnerability, dash for mobility</li>
              <li>Focus on not getting hit (low defense)</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Pip-Exclusive Secrets</h4>
            <ul>
              <li><strong>Hidden Trail Passage:</strong> Sweetport Harbor - dash through cracked wall near lighthouse</li>
              <li><strong>Archipelago Shortcut:</strong> Can dash across narrow bridge gap others can't cross</li>
              <li><strong>Speed Trial:</strong> Borderlands time trial (requires Crumb Boots + Pip's speed)</li>
            </ul>
          </div>
        </div>

        <div class="character-guide">
          <h3>Captain Rummy Nightwave - Complete Guide</h3>
          
          <div class="guide-subsection">
            <h4>Starting Stats</h4>
            <ul>
              <li>Health: 5 Hearts (10 HP)</li>
              <li>Attack Damage: 12</li>
              <li>Attack Range: 32 pixels</li>
              <li>Speed: 80</li>
              <li>Special: Barrel Spin</li>
              <li>Passive: 20% Damage Reduction</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Barrel Spin Ability</h4>
            <p><strong>Activation:</strong> Hold Shift</p>
            <p><strong>Duration:</strong> 0.8 seconds</p>
            <p><strong>Cooldown:</strong> 3 seconds</p>
            <p><strong>Damage:</strong> 15 per hit</p>
            <p><strong>Uses:</strong></p>
            <ul>
              <li>Clear groups of weak enemies instantly</li>
              <li>Break cracked obstacles and barriers</li>
              <li>Activate special spinning mechanisms</li>
              <li>Deal continuous damage to bosses</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Recommended Playstyle</h4>
            <p>
              Rummy is a tank who can withstand punishment while dealing heavy 
              damage. His Barrel Spin makes him excellent for crowded combat 
              situations and breaking through environmental obstacles.
            </p>
            <p><strong>Combat Strategy:</strong></p>
            <ul>
              <li>Engage multiple enemies with spin attack</li>
              <li>Tank hits with damage reduction</li>
              <li>Use heavy attacks on armored enemies</li>
              <li>Save spin for emergency crowd control</li>
            </ul>
          </div>

          <div class="guide-subsection">
            <h4>Rummy-Exclusive Secrets</h4>
            <ul>
              <li><strong>Barrel Break Wall:</strong> Gilded Empire - spin attack on golden cracked wall reveals secret room</li>
              <li><strong>Oracle's Trial:</strong> Rum-Navy Archipelagos - Rummy-only challenge for unique ability upgrade</li>
              <li><strong>Captain's Treasure:</strong> Sunken Cellar - requires barrel spin on underwater mechanism</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Items & Equipment -->
      <section id="items">
        <h2>Items & Equipment</h2>
        <p class="section-intro">
          Items are the key to progression in Fructasia. Each major item unlocks 
          new areas and puzzle-solving capabilities. All items are permanent once obtained.
        </p>

        <div class="item-catalog">
          <div class="item-entry">
            <h3>Hookshot</h3>
            <div class="item-info">
              <p><strong>Location:</strong> Spice Towers & Forests - Spice Caverns mini-dungeon</p>
              <p><strong>How to Obtain:</strong> Defeat the Petrified Panforte Guardian boss</p>
            </div>
            <div class="item-uses">
              <h4>Uses</h4>
              <ul>
                <li>Grapple to distant hookshot points (marked with targets)</li>
                <li>Pull moveable objects toward you</li>
                <li>Stun enemies temporarily (1 second)</li>
                <li>Cross large gaps and reach high platforms</li>
              </ul>
            </div>
            <div class="item-required">
              <h4>Required For</h4>
              <ul>
                <li>Accessing Rum-Navy Archipelagos upper islands</li>
                <li>Multiple heart pieces in all regions</li>
                <li>Several side quest objectives</li>
              </ul>
            </div>
          </div>

          <div class="item-entry">
            <h3>Lantern</h3>
            <div class="item-info">
              <p><strong>Location:</strong> Gilded Crumb Empire - Capital Hill Library</p>
              <p><strong>How to Obtain:</strong> Complete "Lost Archives" quest for Regent Icingworth</p>
            </div>
            <div class="item-uses">
              <h4>Uses</h4>
              <ul>
                <li>Illuminate dark rooms and caves</li>
                <li>Reveal hidden messages and clues</li>
                <li>Ward off shadow enemies (they flee from light)</li>
                <li>Light torches and braziers for puzzles</li>
              </ul>
            </div>
            <div class="item-required">
              <h4>Required For</h4>
              <ul>
                <li>Exploring Gilded Catacombs</li>
                <li>Dark sections of Spice Caverns</li>
                <li>Portions of Glacé Citadel</li>
                <li>Finding several Recipe Pages in dark areas</li>
              </ul>
            </div>
          </div>

          <div class="item-entry">
            <h3>Compass</h3>
            <div class="item-info">
              <p><strong>Location:</strong> Spice Towers & Forests - Nessa Pecanstone's Workshop</p>
              <p><strong>How to Obtain:</strong> Complete "Gathering Ingredients" side quest</p>
            </div>
            <div class="item-uses">
              <h4>Uses</h4>
              <ul>
                <li>Shows dungeon maps automatically</li>
                <li>Marks treasure chest locations on map</li>
                <li>Points arrow to current quest objective</li>
                <li>Reveals hidden rooms on map</li>
              </ul>
            </div>
          </div>

          <div class="item-entry">
            <h3>Crumb Boots</h3>
            <div class="item-info">
              <p><strong>Location:</strong> Borderlands of Remix - Hidden Shop</p>
              <p><strong>Cost:</strong> 500 Crumb Crystals</p>
            </div>
            <div class="item-uses">
              <h4>Effects</h4>
              <ul>
                <li>Increases movement speed by 20%</li>
                <li>Allows walking on crumbling platforms without them collapsing</li>
                <li>Reduces knockback from enemy attacks</li>
                <li>Enables jumping small gaps (1 tile wide)</li>
              </ul>
            </div>
          </div>

          <div class="item-entry">
            <h3>Rum Bottle</h3>
            <div class="item-info">
              <p><strong>Location:</strong> Rum-Navy Archipelagos - Gift from Island Oracles</p>
              <p><strong>How to Obtain:</strong> Complete main quest Chapter 4</p>
            </div>
            <div class="item-uses">
              <h4>Uses</h4>
              <ul>
                <li>Stores healing potion (restores 3 hearts)</li>
                <li>Use with X button when equipped</li>
                <li>Refill at healing fountains (found in safe rooms)</li>
                <li>Can be upgraded to store 3 potions (Oracle quest chain)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- Heart Pieces -->
      <section id="heart-pieces">
        <h2>All Heart Piece Locations (28 Total)</h2>
        <p class="section-intro">
          Collect 4 Heart Pieces to form 1 complete Heart Container, increasing 
          your maximum health by 2 HP (1 heart). There are 28 Heart Pieces total, 
          allowing for 7 additional heart containers.
        </p>

        <div class="collectible-list">
          <div class="region-collectibles">
            <h3>Sweetport Harbor (4 pieces)</h3>
            <ol>
              <li><strong>Behind Lighthouse:</strong> Dash (Pip) or Barrel Spin (Rummy) through cracked wall visible from main dock</li>
              <li><strong>Merchant Quest Reward:</strong> Complete "Lost Merchant's Cargo" side quest</li>
              <li><strong>Rooftop Secret:</strong> Climb to rooftops near market square, follow path north to chest</li>
              <li><strong>Harbor Master's Gift:</strong> Speak to Harbor Master after defeating Brineborn Bulwark</li>
            </ol>
          </div>

          <div class="region-collectibles">
            <h3>Gilded Crumb Empire (6 pieces)</h3>
            <ol start="5">
              <li><strong>Library Secret Room:</strong> Push the bookshelf on the second floor (middle shelf, marked with slightly different color)</li>
              <li><strong>Garden Maze Center:</strong> Navigate the palace hedge maze to the center fountain</li>
              <li><strong>Catacombs Treasure:</strong> In the Gilded Catacombs, defeat the optional Corruption Golem mini-boss in the west chamber</li>
              <li><strong>Market Rooftop:</strong> Use Hookshot to reach the high ledge above the merchant quarter</li>
              <li><strong>Hidden Well:</strong> Drop into the well in the residential district, break the barrier at the bottom</li>
              <li><strong>No-Death Bonus:</strong> Complete all main quests in this region without dying once (across all attempts)</li>
            </ol>
          </div>

          <div class="region-collectibles">
            <h3>Spice Towers & Forests (7 pieces)</h3>
            <ol start="11">
              <li><strong>Tower Summit:</strong> Climb the tallest Spice Tower to the very top</li>
              <li><strong>Burning Trees:</strong> Use Lantern to burn specific dead trees (marked with different texture) to reveal hidden path</li>
              <li><strong>Nessa's Bonus Puzzle:</strong> After getting Hookshot, return to Nessa's workshop and solve the bonus puzzle room</li>
              <li><strong>Fairy Circle:</strong> Stand in the mushroom ring at night (wait until moon appears in sky)</li>
              <li><strong>Sorcha's Perfect Trial:</strong> Complete Sorcha's trial without taking any damage</li>
              <li><strong>Hidden Grove:</strong> Pip-exclusive - dash through secret wall crack in northeast forest</li>
              <li><strong>Cavern Depths:</strong> In Spice Caverns, take the optional path past the main dungeon (requires Lantern)</li>
            </ol>
          </div>

          <div class="region-collectibles">
            <h3>Rum-Navy Archipelagos (5 pieces)</h3>
            <ol start="18">
              <li><strong>Sunken Ship:</strong> Underwater area east of main island (visible from surface)</li>
              <li><strong>Oracle's Challenge:</strong> Complete the Island Oracle's obstacle course without falling</li>
              <li><strong>Barrel Puzzle Island:</strong> Small island with barrel arrangement puzzle (match the pattern shown on nearby sign)</li>
              <li><strong>High Tide Cave:</strong> Only accessible during high tide (wait in-game ~2 minutes for water to rise)</li>
              <li><strong>Captain's Secret:</strong> Rummy-exclusive hidden chest in Sunken Cellar dungeon (requires Barrel Spin on mechanism)</li>
            </ol>
          </div>

          <div class="region-collectibles">
            <h3>Borderlands of Remix (3 pieces)</h3>
            <ol start="23">
              <li><strong>Glitch Room:</strong> Find the "error" room with distorted visual textures (eastern edge of region)</li>
              <li><strong>Speed Challenge:</strong> Complete Nova's time trial course (easier with Crumb Boots)</li>
              <li><strong>Shop Completion:</strong> Purchase all items from the Hidden Shop (includes this heart piece as final item)</li>
            </ol>
          </div>

          <div class="region-collectibles">
            <h3>The Glacé Citadel (3 pieces)</h3>
            <ol start="26">
              <li><strong>Floor 2 Ice Puzzle:</strong> Solve the ice block pushing puzzle (push blocks onto all pressure plates)</li>
              <li><strong>Floor 3 No-Item Boss:</strong> Defeat the boss rematch without using any items (no Rum Bottle healing)</li>
              <li><strong>Floor 4 Treasure Room:</strong> Collect all 4 keys on this floor to unlock the treasure room</li>
            </ol>
          </div>
        </div>
      </section>

      <!-- Boss Strategies -->
      <section id="bosses">
        <h2>Boss Battle Strategies</h2>

        <div class="boss-guide">
          <h3>Brineborn Bulwark</h3>
          <div class="boss-header">
            <p><strong>Location:</strong> Sweetport Harbor - Crumbling Docks</p>
            <p><strong>Difficulty:</strong> ⭐⭐☆☆☆</p>
            <p><strong>Recommended:</strong> 3+ hearts, basic combat understanding</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 1 (100%-60% HP)</h4>
            <div class="attack-list">
              <div class="attack">
                <p><strong>Ground Slam:</strong></p>
                <p class="attack-desc">Raises arms high, then slams down creating circular shockwave</p>
                <p class="attack-counter"><strong>Counter:</strong> Roll sideways when arms reach peak. Safe zone exists directly next to boss.</p>
              </div>
              <div class="attack">
                <p><strong>Barrel Toss:</strong></p>
                <p class="attack-desc">Throws explosive rum barrels in an arc</p>
                <p class="attack-counter"><strong>Counter:</strong> Attack barrels to send them back, or simply dodge. Hitting barrels back deals damage to boss.</p>
              </div>
              <div class="attack">
                <p><strong>Charge:</strong></p>
                <p class="attack-desc">Runs straight across arena</p>
                <p class="attack-counter"><strong>Counter:</strong> Roll perpendicular to charge direction. Don't roll toward or away.</p>
              </div>
            </div>
            <p class="phase-strategy"><strong>Strategy:</strong> Stay mobile. Attack 2-3 times after Ground Slam misses, then retreat. Barrel Toss is your damage opportunity if you can hit them back.</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 2 (60%-0% HP)</h4>
            <div class="attack-list">
              <div class="attack">
                <p><strong>Salt Spray (NEW):</strong></p>
                <p class="attack-desc">Creates 2-3 blue mist zones that damage over time</p>
                <p class="attack-counter"><strong>Counter:</strong> Stay out of mist. Zones last 3 seconds.</p>
              </div>
            </div>
            <p class="phase-strategy"><strong>Strategy:</strong> All Phase 1 attacks are faster. Focus on dodging, only attack during large recovery windows. Salt Spray limits arena space, so positioning is key.</p>
          </div>

          <div class="character-tips">
            <p><strong>As Pip:</strong> Use speed to stay aggressive. Dash in after attacks, strike 1-2 times, dash out. Your mobility makes this fight easy.</p>
            <p><strong>As Rummy:</strong> Tank approach works. Use Barrel Spin when he summons Salt Spray zones. Your damage reduction makes mistakes forgiving.</p>
          </div>

          <div class="boss-rewards">
            <h4>Rewards</h4>
            <ul>
              <li>Rune of Warmth (Spice Rune #1)</li>
              <li>Heart Container (+2 max HP)</li>
              <li>200 Crumb Crystals</li>
            </ul>
          </div>
        </div>

        <div class="boss-guide">
          <h3>The Fractured Primordial (FINAL BOSS)</h3>
          <div class="boss-header">
            <p><strong>Location:</strong> The Glacé Citadel - Floor 5 Throne Room</p>
            <p><strong>Difficulty:</strong> ⭐⭐⭐⭐⭐</p>
            <p><strong>Recommended:</strong> Maximum hearts, all upgrades, full healing items</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 1: The Perfectionist (100%-75% HP)</h4>
            <p class="phase-desc">Crystalline humanoid form with precise, geometric attacks</p>
            <div class="attack-list">
              <div class="attack">
                <p><strong>Geometric Barrage:</strong></p>
                <p class="attack-desc">Fires grid pattern of projectiles</p>
                <p class="attack-counter"><strong>Counter:</strong> Pattern repeats exactly. Memorize safe zones. Weave through gaps.</p>
              </div>
              <div class="attack">
                <p><strong>Reality Shift:</strong></p>
                <p class="attack-desc">Rotates entire arena 90°</p>
                <p class="attack-counter"><strong>Counter:</strong> Adapt immediately. Your position relative to boss changes.</p>
              </div>
              <div class="attack">
                <p><strong>Perfect Order:</strong></p>
                <p class="attack-desc">Freezes player in place</p>
                <p class="attack-counter"><strong>Counter:</strong> Button mash to break free quickly (mash attack button). Core exposed during this - attack immediately after breaking free.</p>
              </div>
            </div>
            <p class="phase-strategy"><strong>Weak Point:</strong> Glowing core, exposed only during recovery after Perfect Order.</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 2: The Devourer (75%-50% HP)</h4>
            <p class="phase-desc">Amorphous corrupted mass, aggressive and consuming</p>
            <div class="attack-list">
              <div class="attack">
                <p><strong>Consumption Vortex:</strong></p>
                <p class="attack-desc">Pulls player toward center</p>
                <p class="attack-counter"><strong>Counter:</strong> Move opposite direction. Use walls and obstacles to resist pull.</p>
              </div>
              <div class="attack">
                <p><strong>Spore Cloud:</strong></p>
                <p class="attack-desc">Creates damaging fog zones</p>
                <p class="attack-counter"><strong>Counter:</strong> Stay in clear areas only. Fog does continuous damage.</p>
              </div>
              <div class="attack">
                <p><strong>Devour Lunge:</strong></p>
                <p class="attack-desc">Grab attack with wind-up animation</p>
                <p class="attack-counter"><strong>Counter:</strong> Dodge roll when lunge begins. If grabbed, mash buttons to escape faster. Takes massive damage if you don't escape.</p>
              </div>
              <div class="attack">
                <p><strong>Golem Summon:</strong></p>
                <p class="attack-desc">Spawns 2 Corruption Golems</p>
                <p class="attack-counter"><strong>Counter:</strong> Kite them. Don't fight directly. Focus on boss.</p>
              </div>
            </div>
            <p class="phase-strategy"><strong>Arena Change:</strong> Floor becomes unstable. Sections dissolve permanently. Stay on solid ground.</p>
            <p class="phase-strategy"><strong>Weak Point:</strong> Back, exposed during lunge attacks.</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 3: The Void (50%-25% HP)</h4>
            <p class="phase-desc">Nearly invisible shadowy form. Audio cues essential.</p>
            <div class="attack-list">
              <div class="attack">
                <p><strong>Void Portals:</strong></p>
                <p class="attack-desc">Teleporting hazards appear randomly</p>
                <p class="attack-counter"><strong>Counter:</strong> LISTEN for audio cue before portal opens. Move away from sound source.</p>
              </div>
              <div class="attack">
                <p><strong>Entropy Wave:</strong></p>
                <p class="attack-desc">Slow-moving wall of destruction</p>
                <p class="attack-counter"><strong>Counter:</strong> MUST dodge. Very high damage. Telegraphed heavily.</p>
              </div>
              <div class="attack">
                <p><strong>Reality Erasure:</strong></p>
                <p class="attack-desc">Removes sections of arena permanently</p>
                <p class="attack-counter"><strong>Counter:</strong> Watch for warning glow on floor. Move to safe ground.</p>
              </div>
              <div class="attack">
                <p><strong>Shadow Clones:</strong></p>
                <p class="attack-desc">Creates 3-4 fake bosses</p>
                <p class="attack-counter"><strong>Counter:</strong> Real one has slight shimmer effect. Focus fire on correct one.</p>
              </div>
            </div>
            <p class="phase-strategy"><strong>Arena:</strong> Darkness. Limited visibility. Lantern helps but drains over time. Conserve light for when you need it.</p>
            <p class="phase-strategy"><strong>Audio is critical.</strong> Turn up volume. Listen for directional sound cues.</p>
          </div>

          <div class="boss-phases">
            <h4>Phase 4: Fractured Fusion (25%-0% HP)</h4>
            <p class="phase-desc">Cycles through all three forms every 20 seconds</p>
            <p class="phase-strategy"><strong>Special Mechanic at 10% HP:</strong></p>
            <ul>
              <li>Grand Duke Brambleton appears and begins sealing ritual</li>
              <li>PROTECT DUKE for 30 seconds - keep enemies away from him</li>
              <li>Final QTE sequence: Press prompted buttons to assist sealing</li>
              <li>SUCCESS = Victory / FAILURE = Repeat this phase</li>
            </ul>
          </div>

          <div class="character-tips">
            <p><strong>As Pip:</strong> Mobility is everything. Dash through dangerous zones. Speed allows you to protect Duke easily in Phase 4.</p>
            <p><strong>As Rummy:</strong> Tank positioning viable Phases 1-2. Defensive play required Phase 3-4. Barrel Spin clears adds in Phase 2. Use damage reduction wisely.</p>
          </div>

          <div class="general-tips">
            <h4>General Strategy Tips</h4>
            <ul>
              <li>Bring 3 Rum Bottle charges (max healing items)</li>
              <li>Learn Phase 3 audio cues in advance (practice the phase)</li>
              <li>Save special abilities for emergencies in Phase 4</li>
              <li>Survival > Damage in final 10% HP</li>
              <li>If Duke dies, restart from Phase 4 beginning</li>
            </ul>
          </div>

          <div class="boss-rewards">
            <h4>Rewards</h4>
            <ul>
              <li>Game Completion</li>
              <li>Ending Cutscene (Standard or True based on completion %)</li>
              <li>Unlock New Game+</li>
              <li>Unlock THIS Strategy Guide permanently</li>
              <li>Website Guide Unlock Code sent to localStorage</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- True Ending -->
      <section id="true-ending">
        <h2>True Ending Requirements</h2>
        <div class="true-ending-content">
          <p class="warning-box">
            <strong>⚠️ SPOILER WARNING:</strong> This section contains major story spoilers 
            about the game's true ending. Only read if you've completed the standard ending 
            or don't mind spoilers.
          </p>

          <div class="true-ending-requirements">
            <h3>How to Unlock the True Ending</h3>
            <p>Complete ALL of the following before defeating the final boss:</p>
            <ol>
              <li>Collect all 25 Recipe Pages</li>
              <li>Complete all main story quests</li>
              <li>Complete all side quests (8 total)</li>
              <li>Obtain all 6 Spice Runes</li>
              <li>Collect at least 24 Heart Pieces (6+ heart containers)</li>
            </ol>
          </div>

          <div class="true-ending-difference">
            <h3>What Changes</h3>
            <p>Instead of simply resealing the Fractured Primordial, the combined 
            efforts of all factions allow you to permanently destroy the corrupted 
            artifact. All major NPCs contribute their power in a final sequence:</p>
            <ul>
              <li>Grand Duke Brambleton channels the Empire's tradition</li>
              <li>Sorcha Panforte provides Guild of Spices knowledge</li>
              <li>Island Oracles contribute Rum-Navy spiritual power</li>
              <li>Nessa Pecanstone adds Foragebound Clans' strength</li>
              <li>Nova Remix represents Borderlands' innovation</li>
            </ul>
          </div>

          <div class="true-ending-scene">
            <h3>True Ending Cutscene</h3>
            <p>After the final battle, instead of a simple sealing, you witness:</p>
            <ul>
              <li>All faction leaders gathering at the Primordial Rune</li>
              <li>A ritual that fully purifies the corruption</li>
              <li>The Great Crumbling stops permanently</li>
              <li>Fructasia enters a new era without the Rune's binding magic</li>
              <li>Final scene: Pip and Rummy overlooking the restored realm</li>
              <li>Text: "The Realms are yours to explore. Forever."</li>
            </ul>
          </div>

          <div class="true-ending-rewards">
            <h3>True Ending Exclusive Rewards</h3>
            <ul>
              <li><strong>Master Mode:</strong> Harder enemy variants, new challenges</li>
              <li><strong>Costume Unlocks:</strong> Alternate appearances for Pip and Rummy</li>
              <li><strong>NPC Playable Characters:</strong> Play as Grand Duke, Sorcha, or Nova in New Game+</li>
              <li><strong>Secret Postgame Dungeon:</strong> "The Rift" - ultimate challenge with unique rewards</li>
              <li><strong>Developer Commentary:</strong> Unlocks commentary mode in replays</li>
            </ul>
          </div>
        </div>
      </section>
    </article>
  </main>

  <footer>
    <div class="footer-content">
      <p>&copy; 2025 The Spiced Realms of Fructasia</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>

File: website/styles.css
css/* ===== GLOBAL STYLES ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --color-bg-dark: #2a1810;
  --color-bg-medium: #3a2410;
  --color-bg-light: #5a3a1a;
  --color-primary: #ffa500;
  --color-primary-light: #ffb84d;
  --color-text: #f5deb3;
  --color-text-dim: #d2b48c;
  --color-accent: #8b4513;
  --color-border: #654321;
  
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 2rem;
  --spacing-lg: 3rem;
  --spacing-xl: 4rem;
  
  --font-main: 'Courier New', monospace;
  --font-size-base: 16px;
}

body {
  font-family: var(--font-main);
  background-color: var(--color-bg-dark);
  color: var(--color-text);
  line-height: 1.6;
  font-size: var(--font-size-base);
}

/* ===== TYPOGRAPHY ===== */
h1, h2, h3, h4, h5, h6 {
  line-height: 1.2;
  margin-bottom: var(--spacing-sm);
}

h1 {
  font-size: 3rem;
  color: var(--color-primary);
  text-shadow: 3px 3px 6px rgba(0,0,0,0.5);
}

h2 {
  font-size: 2.5rem;
  color: var(--color-primary);
  text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
}

h3 {
  font-size: 2rem;
  color: var(--color-primary-light);
}

h4 {
  font-size: 1.5rem;
  color: var(--color-text);
}

p {
  margin-bottom: var(--spacing-sm);
}

a {
  color: var(--color-primary);
  text-decoration: none;
  transition: color 0.3s;
}

a:hover {
  color: var(--color-primary-light);
}

/* ===== HEADER ===== */
header {
  background: linear-gradient(135deg, var(--color-bg-light) 0%, var(--color-bg-medium) 100%);
  padding: var(--spacing-md);
  box-shadow: 0 4px 6px rgba(0,0,0,0.3);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  text-align: center;
  margin-bottom: var(--spacing-sm);
}

.tagline {
  font-size: 1.2rem;
  color: var(--color-text-dim);
  font-style: italic;
  margin-bottom: 0;
}

nav {
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

nav a {
  color: var(--color-text);
  font-size: 1.1rem;
  padding: 0.5rem 1rem;
  border: 2px solid var(--color-primary);
  border-radius: 5px;
  transition: all 0.3s;
}

nav a:hover {
  background-color: var(--color-primary);
  color: var(--color-bg-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(255,165,0,0.3);
}

nav a.locked {
  opacity: 0.5;
  cursor: not-allowed;
  border-color: #666;
}

nav a.locked:hover {
  background-color: transparent;
  color: var(--color-text);
  transform: none;
  box-shadow: none;
}

/* ===== MAIN CONTENT ===== */
main {
  max-width: 1400px;
  margin: 0 auto;
  padding: var(--spacing-md);
}

section {
  margin-bottom: var(--spacing-xl);
}

section h2 {
  text-align: center;
  margin-bottom: var(--spacing-md);
}

/* ===== HERO SECTION ===== */
#hero {
  text-align: center;
  padding: var(--spacing-xl) var(--spacing-md);
  background: linear-gradient(135deg, var(--color-bg-medium) 0%, var(--color-bg-light) 100%);
  border-radius: 10px;
  margin-bottom: var(--spacing-lg);
  box-shadow: 0 6px 12px rgba(0,0,0,0.4);
}

.logo-container {
  margin-bottom: var(--spacing-md);
}

.game-title {
  font-size: 3.5rem;
  color: var(--color-primary);
  text-shadow: 4px 4px 8px rgba(0,0,0,0.7);
  letter-spacing: 2px;
}

.description {
  font-size: 1.3rem;
  max-width: 800px;
  margin: 0 auto var(--spacing-md);
  line-height: 1.8;
  color: var(--color-text);
}

.cta-button {
  display: inline-block;
  padding: 1rem 2rem;
  font-size: 1.3rem;
  font-weight: bold;
  color: var(--color-bg-dark);
  background-color: var(--color-primary);
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.3);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cta-button:hover {
  background-color: var(--color-primary-light);
  transform: translateY(-3px);
  box-shadow: 0 6px 12px rgba(0,0,0,0.4);
  color: var(--color-bg-dark);
}

/* ===== GAME CONTAINER ===== */
.game-container {
  background-color: #000;
  padding: var(--spacing-sm);
  border-radius: 10px;
  margin-bottom: var(--spacing-md);
  box-shadow: 0 6px 12px rgba(0,0,0,0.5);
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
}

.game-container iframe {
  width: 100%;
  height: 720px;
  border: none;
  border-radius: 5px;
  display: block;
}

/* ===== CONTROLS INFO ===== */
.controls-info {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  border-radius: 10px;
  border: 2px solid var(--color-primary);
  max-width: 1000px;
  margin: 0 auto;
}

.controls-info h3 {
  text-align: center;
  margin-bottom: var(--spacing-md);
  color: var(--color-primary);
}

.controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-md);
}

.control-group h4 {
  color: var(--color-primary-light);
  margin-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
}

.control-group ul {
  list-style: none;
  padding: 0;
}

.control-group li {
  padding: 0.5rem 0;
  border-bottom: 1px solid rgba(255,165,0,0.1);
}

.control-group li:last-child {
  border-bottom: none;
}

.control-group strong {
  color: var(--color-primary);
  font-weight: bold;
}

/* ===== FEATURES ===== */
.features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
}

.feature {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  border-radius: 10px;
  text-align: center;
  border: 2px solid var(--color-bg-light);
  transition: all 0.3s;
}

.feature:hover {
  border-color: var(--color-primary);
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(255,165,0,0.3);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-sm);
}

.feature h3 {
  margin-bottom: var(--spacing-sm);
}

/* ===== CHARACTERS ===== */
.characters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-md);
}

.character-card {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  border-radius: 10px;
  border: 3px solid var(--color-bg-light);
  transition: all 0.3s;
}

.character-card:hover {
  border-color: var(--color-primary);
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(255,165,0,0.4);
}

.character-portrait {
  margin-bottom: var(--spacing-md);
}

.character-placeholder {
  width: 100%;
  height: 200px;
  border-radius: 10px;
  border: 2px solid var(--color-primary);
}

.character-card h3 {
  text-align: center;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.character-type {
  text-align: center;
  color: var(--color-primary-light);
  font-style: italic;
  margin-bottom: var(--spacing-sm);
  font-size: 1.1rem;
}

.character-description {
  margin-bottom: var(--spacing-md);
  line-height: 1.7;
}

.character-stats {
  margin: var(--spacing-md) 0;
}

.stat {
  margin-bottom: var(--spacing-sm);
}

.stat-label {
  display: inline-block;
  width: 100px;
  color: var(--color-primary);
  font-weight: bold;
}

.stat-bar {
  display: inline-block;
  width: calc(100% - 110px);
  height: 20px;
  background-color: #1a0a00;
  border: 1px solid var(--color-primary);
  border-radius: 10px;
  overflow: hidden;
  vertical-align: middle;
  position: relative;
}

.stat-bar::before {
  content: '';
  display: block;
  height: 100%;
  width: var(--value, 0%);
  background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
  transition: width 0.5s ease;
}

.character-abilities {
  background-color: var(--color-bg-light);
  padding: var(--spacing-sm);
  border-radius: 5px;
  margin-top: var(--spacing-md);
}

.character-abilities h4 {
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

/* ===== UNLOCK SECTION ===== */
.unlock-box {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-lg);
  border-radius: 10px;
  border: 3px solid var(--color-primary);
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
  box-shadow: 0 8px 16px rgba(0,0,0,0.4);
}

.unlock-box h2 {
  margin-bottom: var(--spacing-md);
}

.unlock-intro {
  font-size: 1.2rem;
  margin-bottom: var(--spacing-md);
}

.unlock-features {
  text-align: left;
  max-width: 600px;
  margin: var(--spacing-md) auto;
  list-style-position: inside;
}

.unlock-features li {
  margin: 0.5rem 0;
  padding-left: var(--spacing-sm);
}

.progress-container {
  margin-top: var(--spacing-md);
}

#unlock-progress {
  font-size: 1.3rem;
  font-weight: bold;
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

#progress-value {
  color: var(--color-primary-light);
}

.progress-bar-container {
  width: 100%;
  height: 30px;
  background-color: #1a0a00;
  border: 2px solid var(--color-primary);
  border-radius: 15px;
  overflow: hidden;
  margin-top: var(--spacing-sm);
}

.progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
  transition: width 0.5s ease;
  width: 0%;
}

/* ===== GUIDE PAGE ===== */
.guide-page {
  background-color: #1a0a00;
}

.guide-locked {
  min-height: 60vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl);
}

.locked-message {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-xl);
  border-radius: 10px;
  border: 3px solid #666;
  text-align: center;
  max-width: 600px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.5);
}

.lock-icon {
  font-size: 4rem;
  margin-bottom: var(--spacing-md);
}

.locked-message h2 {
  color: #999;
  margin-bottom: var(--spacing-md);
}

.locked-description {
  font-size: 1.2rem;
  margin: var(--spacing-md) 0;
}

.progress-display {
  margin: var(--spacing-md) 0;
}

.guide-content {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-md);
  align-items: flex-start;
}

.guide-sidebar {
  flex: 0 0 250px;
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  border-radius: 10px;
  position: sticky;
  top: 100px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
}

.guide-sidebar h3 {
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
  text-align: center;
}

.guide-nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.guide-nav a {
  color: var(--color-text);
  padding: 0.75rem;
  border-radius: 5px;
  transition: all 0.3s;
  border-left: 3px solid transparent;
}

.guide-nav a:hover {
  background-color: var(--color-bg-light);
  padding-left: 1.5rem;
  border-left-color: var(--color-primary);
}

.guide-main {
  flex: 1;
  background-color: var(--color-bg-dark);
  padding: var(--spacing-lg);
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
}

.guide-main section {
  margin-bottom: var(--spacing-xl);
  padding-bottom: var(--spacing-lg);
  border-bottom: 2px solid var(--color-bg-light);
}

.guide-main section:last-child {
  border-bottom: none;
}

/* ===== GUIDE CONTENT ELEMENTS ===== */
.section-intro {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-sm);
  background-color: var(--color-bg-medium);
  border-left: 4px solid var(--color-primary);
  border-radius: 5px;
}

.region-card,
.item-entry,
.character-guide,
.boss-guide {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  margin: var(--spacing-md) 0;
  border-radius: 10px;
  border-left: 4px solid var(--color-primary);
}

.region-type,
.item-info,
.boss-header {
  color: var(--color-text-dim);
  font-style: italic;
  margin-bottom: var(--spacing-sm);
}

.region-details,
.item-uses,
.item-required,
.guide-subsection,
.boss-phases {
  margin: var(--spacing-sm) 0;
}

.region-details p,
.item-uses p,
.item-required p {
  margin: 0.5rem 0;
}

.region-connections {
  margin-top: var(--spacing-sm);
  padding-top: var(--spacing-sm);
  border-top: 1px solid var(--color-border);
}

.guide-subsection h4 {
  color: var(--color-primary-light);
  margin-bottom: var(--spacing-sm);
  border-bottom: 1px solid var(--color-border);
  padding-bottom: 0.5rem;
}

.attack-list {
  margin: var(--spacing-sm) 0;
}

.attack {
  background-color: var(--color-bg-light);
  padding: var(--spacing-sm);
  margin: var(--spacing-sm) 0;
  border-radius: 5px;
}

.attack-desc {
  color: var(--color-text-dim);
  font-style: italic;
  margin: 0.25rem 0;
}

.attack-counter {
  color: var(--color-primary-light);
  font-weight: bold;
  margin: 0.25rem 0;
}

.phase-strategy {
  background-color: var(--color-bg-dark);
  padding: var(--spacing-sm);
  border-radius: 5px;
  margin-top: var(--spacing-sm);
  border-left: 3px solid var(--color-primary-light);
}

.character-tips,
.general-tips {
  background-color: var(--color-bg-light);
  padding: var(--spacing-sm);
  border-radius: 5px;
  margin: var(--spacing-sm) 0;
}

.boss-rewards {
  background-color: var(--color-bg-dark);
  padding: var(--spacing-sm);
  border-radius: 5px;
  border: 2px solid var(--color-primary);
  margin-top: var(--spacing-md);
}

.boss-rewards h4 {
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.collectible-list {
  margin-top: var(--spacing-md);
}

.region-collectibles {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  margin: var(--spacing-md) 0;
  border-radius: 10px;
  border-left: 4px solid var(--color-primary);
}

.region-collectibles h3 {
  color: var(--color-primary);
  margin-bottom: var(--spacing-sm);
}

.region-collectibles ol {
  padding-left: var(--spacing-md);
}

.region-collectibles li {
  margin: 0.75rem 0;
  line-height: 1.7;
}

.warning-box {
  background-color: #4a1a1a;
  border: 2px solid #ff4444;
  padding: var(--spacing-sm);
  border-radius: 5px;
  margin: var(--spacing-md) 0;
  color: #ffcccc;
}

.true-ending-requirements,
.true-ending-difference,
.true-ending-scene,
.true-ending-rewards {
  background-color: var(--color-bg-medium);
  padding: var(--spacing-md);
  margin: var(--spacing-md) 0;
  border-radius: 10px;
  border-left: 4px solid var(--color-primary);
}

/* ===== FOOTER ===== */
footer {
  background-color: #1a0a00;
  padding: var(--spacing-md);
  text-align: center;
  color: var(--color-text-dim);
  border-top: 2px solid var(--color-primary);
  margin-top: var(--spacing-xl);
}

.footer-content p {
  margin: 0.5rem 0;
}

.footer-links {
  margin-top: var(--spacing-sm);
  display: flex;
  justify-content: center;
  gap: var(--spacing-md);
}

.footer-links a {
  color: var(--color-text-dim);
  transition: color 0.3s;
}

.footer-links a:hover {
  color: var(--color-primary);
}

/* ===== UTILITY ===== */
.hidden {
  display: none !important;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1200px) {
  .guide-content {
    flex-direction: column;
  }
  
  .guide-sidebar {
    position: static;
    flex: 1;
    max-height: none;
  }
}

@media (max-width: 768px) {
  h1 {
    font-size: 2rem;
  }
  
  h2 {
    font-size: 1.8rem;
  }
  
  .game-title {
    font-size: 2.5rem;
  }
  
  .game-container iframe {
    height: 400px;
  }
  
  .characters-grid {
    grid-template-columns: 1fr;
  }
  
  .controls-grid {
    grid-template-columns: 1fr;
  }
  
  nav {
    flex-direction: column;
    gap: var(--spacing-sm);
  }
  
  nav a {
    display: block;
  }
}

@media (max-width: 480px) {
  :root {
    --spacing-md: 1rem;
    --spacing-lg: 1.5rem;
    --spacing-xl: 2rem;
  }
  
  .game-title {
    font-size: 2rem;
  }
  
  .description {
    font-size: 1rem;
  }
}

File: website/script.js
javascript// ===== GUIDE UNLOCK SYSTEM =====

// Check if guide is unlocked
function checkGuideUnlock() {
  const gameCompleted = localStorage.getItem('fructasia_completed');
  const guideLink = document.getElementById('guide-link');
  
  if (gameCompleted === 'true') {
    if (guideLink) {
      guideLink.classList.remove('locked');
      guideLink.textContent = 'Guide ✓';
      guideLink.style.borderColor = '#00ff00';
    }
    unlockGuide();
  } else {
    updateProgress();
  }
}

// Update progress display
function updateProgress() {
  const progress = parseInt(localStorage.getItem('fructasia_progress') || '0');
  const progressValue = document.getElementById('progress-value');
  const progressBar = document.getElementById('progress-bar');
  const guideProgress = document.getElementById('guide-progress');
  const guideProgressBar = document.getElementById('guide-progress-bar');
  
  if (progressValue) {
    progressValue.textContent = progress + '%';
  }
  
  if (progressBar) {
    progressBar.style.width = progress + '%';
  }
  
  if (guideProgress) {
    guideProgress.textContent = progress + '%';
  }
  
  if (guideProgressBar) {
    guideProgressBar.style.width = progress + '%';
  }
}

// Unlock the guide
function unlockGuide() {
  const guideLocked = document.getElementById('guide-locked');
  const guideContent = document.getElementById('guide-content');
  
  if (guideLocked && guideContent) {
    guideLocked.classList.add('hidden');
    guideContent.classList.remove('hidden');
  }
}

// ===== IFRAME COMMUNICATION =====

// Listen for messages from game iframe
window.addEventListener('message', function(event) {
  // Security: Verify origin if needed
  // if (event.origin !== 'YOUR_REPLIT_URL') return;
  
  if (event.data.type === 'progress') {
    localStorage.setItem('fructasia_progress', event.data.value);
    updateProgress();
  }
  
  if (event.data.type === 'completed') {
    localStorage.setItem('fructasia_completed', 'true');
    localStorage.setItem('fructasia_progress', '100');
    checkGuideUnlock();
    
    // Show completion message
    showCompletionModal();
  }
  
  if (event.data.type === 'save') {
    // Handle save data
    localStorage.setItem('fructasia_save', JSON.stringify(event.data.saveData));
  }
});

// Show completion modal
function showCompletionModal() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.9);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10000;
  `;
  
  const content = document.createElement('div');
  content.style.cssText = `
    background: #3a2410;
    padding: 3rem;
    border-radius: 10px;
    border: 3px solid #ffa500;
    text-align: center;
    max-width: 600px;
  `;
  
  content.innerHTML = `
    <h2 style="color: #ffa500; margin-bottom: 1rem;">🎉 Congratulations!</h2>
    <p style="font-size: 1.2rem; margin-bottom: 2rem; color: #f5deb3;">
      You have completed The Spiced Realms of Fructasia!<br>
      The complete strategy guide has been unlocked.
    </p>
    <button id="view-guide-btn" style="
      padding: 1rem 2rem;
      font-size: 1.1rem;
      background: #ffa500;
      color: #2a1810;
      border: none;
      border-radius: 5px;
      cursor: pointer;
      font-family: 'Courier New', monospace;
      font-weight: bold;
    ">View Strategy Guide</button>
    <button id="close-modal-btn" style="
      padding: 1rem 2rem;
      font-size: 1.1rem;
      background: #5a3a1a;
      color: #f5deb3;
      border: 2px solid #ffa500;
      border-radius: 5px;
      cursor: pointer;
      font-family: 'Courier New', monospace;
      margin-left: 1rem;
    ">Close</button>
  `;
  
  modal.appendChild(content);
  document.body.appendChild(modal);
  
  document.getElementById('view-guide-btn').addEventListener('click', () => {
    window.location.href = 'guide.html';
  });
  
  document.getElementById('close-modal-btn').addEventListener('click', () => {
    document.body.removeChild(modal);
  });
}

// ===== SMOOTH SCROLLING =====

document.addEventListener('DOMContentLoaded', function() {
  checkGuideUnlock();
  
  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

// ===== GAME COMMUNICATION HELPER =====

// Helper function for game to call to send progress
// This should be called from within the game code
window.sendProgressToWebsite = function(percentage) {
  window.parent.postMessage({
    type: 'progress',
    value: percentage
  }, '*');
};

window.sendCompletionToWebsite = function() {
  window.parent.postMessage({
    type: 'completed'
  }, '*');
};

// ===== DEBUG HELPERS =====

// Uncomment to manually unlock guide for testing
// localStorage.setItem('fructasia_completed', 'true');
// localStorage.setItem('fructasia_progress', '100');

// Uncomment to reset progress
// localStorage.removeItem('fructasia_completed');
// localStorage.removeItem('fructasia_progress');
// localStorage.removeItem('fructasia_save');

Due to character limits, I'll continue with the final sections in the next response. Shall I continue with:

Section 12: Asset Specifications
Section 13: Development Phases
Section 14: Testing Checklist
Final Quick Start Instructions
continue4:38 PMSECTION 12: ASSET SPECIFICATIONS
Sprite Specifications
Character Sprites
Pip Pocketloaf

Canvas Size: 32x32 pixels
Body: Small rectangular fruitcake (light golden-orange color #FFA500)
Visible Features:

Small bright raisin eyes
Cheerful smile
Compact proportions
Visible crumb texture with small fruit pieces


Animation Requirements:

Idle: 4 frames per direction (subtle breathing motion)
Walk: 8 frames per direction (bouncy stride)
Attack: 4 frames per direction (quick slash motion)
Roll: 6 frames (spinning motion, directionally neutral)
Frame Rate: 12 FPS for movement, 15 FPS for combat



Captain Rummy Nightwave

Canvas Size: 48x48 pixels
Body: Larger, barrel-shaped fruitcake (dark brown #8B4513)
Visible Features:

Deep-set raisin eyes
Confident expression
Broader shoulders
Dark, saturated crumb texture
Rum-soaked appearance (glossy highlights)


Animation Requirements:

Idle: 4 frames per direction (slow breathing)
Walk: 8 frames per direction (heavy stride)
Attack: 4 frames per direction (powerful swing)
Spin: 8 frames (360° rotation, expanding hitbox visual)
Frame Rate: 10 FPS for movement, 12 FPS for combat



Enemy Sprites
Stale Sentry

Canvas Size: 32x32 pixels
Appearance: Hardened, cracked fruitcake guardian
Colors: Dull gray-brown (#8B7355), cracked texture
Animations:

Idle: 4 frames (shifting weight)
Walk: 4 frames (stiff movement)
Attack: 3 frames (lunge punch)
Hit: 2 frames (recoil)
Death: 4 frames (crumbling apart)



Mold Slime

Canvas Size: 32x32 pixels (20x16 body)
Appearance: Gelatinous corrupted cake mass
Colors: Sickly green (#9ACD32) with darker spots
Animations:

Idle: 4 frames (pulsing)
Jump: 3 frames (squash and stretch)
Hit: 2 frames
Death: 3 frames (dissolving)



Boss Sprites
Brineborn Bulwark

Canvas Size: 96x96 pixels
Appearance: Massive corrupted coastal guardian
Colors: Dark blue-gray (#4682B4), corroded details
Features: Barnacle accents, salt crystal formations
Animations:

Idle: 6 frames (breathing, shifting stance)
Ground Slam: 8 frames (wind-up, impact, recovery)
Barrel Toss: 6 frames (grab, throw motion)
Charge: 4 frames (charge cycle)
Salt Spray: 5 frames (spray motion)
Hit: 2 frames
Phase Transition: 8 frames (flash, transformation)
Death: 12 frames (extended crumbling)



Marchioness of Mold

Canvas Size: 64x64 pixels
Appearance: Elegant corrupted white fruitcake noble
Colors: Decayed white (#F5F5DC) with purple corruption (#9370DB)
Features: Jeweled fruit accents, tattered icing
Animations:

Idle: 6 frames (floating slightly)
Jewel Barrage: 6 frames (casting motion)
Glaze Wave: 5 frames (ground sweep)
Mirror Image: 4 frames (multiplication effect)
Corruption Aura: 6 frames (pulsing energy)
Dash Attack: 4 frames (rapid movement)
Hit: 2 frames
Phase Transition: 8 frames
Death: 16 frames (extended dissolution)



Fractured Primordial

Canvas Size: Variable (96x96 base)
Three Forms:

Perfectionist: Crystalline humanoid (#E0FFFF)
Devourer: Amorphous mass (#4B0082)
Void: Shadow form (#191970)


Each form requires full animation set
Shared animations: Phase shift (10 frames), death sequence (20 frames)

Item & Collectible Sprites
Items

Size: 16x16 pixels
Style: Simple, iconic, high contrast
Items:

Hookshot: Silver hook with chain (#C0C0C0)
Lantern: Golden lantern with glow (#FFD700)
Compass: Brass compass with needle (#CD7F32)
Crumb Boots: Brown boots (#A0522D)
Rum Bottle: Dark bottle with liquid (#8B4513)



Collectibles

Size: 12x12 to 16x16 pixels
Heart Piece: Quarter-heart red (#FF0000) with sparkle
Crumb Crystal: Gold hexagon (#FFD700) with shimmer
Spice Rune: Purple star (#9370DB) with glow
Recipe Page: Scroll paper (#F5DEB3) with text

UI Elements

Heart Full: 16x16, vibrant red (#FF0000)
Heart Half: 16x16, half-filled
Heart Empty: 16x16, outline only
Item Slot: 32x32, ornate frame
Dialogue Box: 9-slice scalable, brown frame


Tileset Specifications
General Tileset Rules

Tile Size: 16x16 pixels
Autotiling: Support for edge detection
Layers: Ground, Decorations, Walls, Collision
Collision: Set via Tiled properties

Sweetport Harbor Tileset

Theme: Coastal town, weathered docks
Palette:

Wood: #8B4513, #A0522D
Stone: #696969, #808080
Water: #4682B4, #5F9EA0
Sand: #F5DEB3, #D2B48C


Tiles Required:

Ground: Wooden planks (8 variations), cobblestone (4), sand (4), water (animated, 4 frames)
Walls: Buildings (16 variations), fences, dock posts
Decorations: Barrels, crates, ropes, lanterns, seaweed
Special: Crumbling edges (animated, 3 frames)



Gilded Empire Tileset

Theme: Opulent kingdom, golden architecture
Palette:

Gold: #FFD700, #FFA500
Marble: #F5F5DC, #DCDCDC
Rich Brown: #8B4513, #654321


Tiles Required:

Ground: Polished marble (8), royal carpet (4), garden path (4)
Walls: Palace walls (20 variations), columns, arches
Decorations: Statues, banners, fountains, chandeliers
Special: Heraldic patterns, icing filigree details



Spice Forest Tileset

Theme: Mystical forest, ancient towers
Palette:

Forest Green: #228B22, #006400
Brown: #8B4513, #654321
Stone: #696969, #A9A9A9
Magic Glow: #9370DB, #DDA0DD


Tiles Required:

Ground: Grass (8), dirt path (4), moss (4), cave floor (4)
Walls: Trees (12 variations), tower bricks, cave walls
Decorations: Mushrooms, flowers, torches, runes, crystals
Special: Glowing spice runes (animated, 4 frames)



Rum-Navy Archipelago Tileset

Theme: Island chains, nautical structures
Palette:

Ocean Blue: #1E90FF, #4169E1
Sand: #F4A460, #D2691E
Wood: #8B4513, #A0522D


Tiles Required:

Ground: Water (animated), sand (8), wooden docks (8)
Walls: Ships, lighthouses, island rocks
Decorations: Barrels, anchors, sails, palm trees, coral
Special: Hookshot points (marked targets)



Borderlands Tileset

Theme: Experimental, chaotic mixing
Palette:

Neon Colors: #FF00FF, #00FFFF, #FFFF00
Dark Base: #2F4F4F, #1C1C1C
Mixed: All previous palettes combined


Tiles Required:

Ground: Glitch patterns (12), mixed styles (8)
Walls: Distorted architecture, experimental structures
Decorations: Neon signs, unusual objects, modern elements
Special: Reality distortion zones (animated, 6 frames)



Glacé Citadel Tileset

Theme: Frozen final dungeon, icy spires
Palette:

Ice Blue: #E0FFFF, #B0E0E6
Dark Stone: #2F4F4F, #36454F
Corruption Purple: #4B0082, #6A5ACD


Tiles Required:

Ground: Ice (8, some slippery), stone (8), corruption (animated)
Walls: Ice walls, frozen architecture, corruption growths
Decorations: Icicles, frozen statues, braziers, dark crystals
Special: Puzzle elements (ice blocks, pressure plates, gates)




Audio Specifications
Music Tracks
Format: MP3 or OGG
Bitrate: 128 kbps
Loop: Seamless looping required
Length: 60-120 seconds per track
Track List:

Title Theme - Welcoming, adventurous (90s)
Overworld Theme - Upbeat exploration (120s)
Sweetport Harbor - Coastal, relaxed with urgency undertone (90s)
Gilded Empire - Regal, ceremonial (100s)
Spice Forest - Mystical, natural (110s)
Rum-Navy Theme - Nautical, rhythmic (100s)
Borderlands Theme - Electronic, experimental (90s)
Dungeon Theme - Tense, atmospheric (120s)
Boss Battle - Intense, driving rhythm (60s)
Final Boss - Epic, layered, evolving (180s, 3 phases)
Victory Fanfare - Triumphant (10s, non-looping)
Game Over - Somber (15s, non-looping)

Sound Effects
Format: WAV or OGG
Sample Rate: 44.1 kHz
Length: Under 1 second (except ambience)
Normalization: -3dB peak
Essential SFX:

Combat:

sword-slash.wav (whoosh sound)
hit.wav (impact with crunch)
player-hurt.wav (damage grunt)
enemy-die.wav (defeat sound with fade)
barrel-spin.wav (spinning whoosh)
crumb-dash.wav (quick burst)


Items & Collectibles:

item-get.wav (triumphant chime)
heart-collect.wav (healing chime)
crystal-collect.wav (sparkle)
door-open.wav (creaking)
puzzle-solve.wav (success tone)
hookshot-fire.wav (mechanical launch)
hookshot-attach.wav (clank)


UI:

menu-select.wav (confirm beep)
menu-move.wav (cursor move)
pause.wav (time stop effect)
text-scroll.wav (subtle tick, for dialogue)


Ambient:

footstep.wav (multiple variations for different terrain)
water-splash.wav
fire-crackle.wav (looping)
wind-blow.wav (looping)




Placeholder Asset Creation
For rapid prototyping in Replit, use these placeholders:
javascript// In PreloadScene, add this function:
createPlaceholderAssets() {
  // Pip placeholder
  const pipGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  pipGraphics.fillStyle(0xffa500); // Orange
  pipGraphics.fillRect(0, 0, 32, 32);
  pipGraphics.fillStyle(0x000000); // Eyes
  pipGraphics.fillRect(10, 12, 4, 4);
  pipGraphics.fillRect(18, 12, 4, 4);
  pipGraphics.generateTexture('pip-placeholder', 32, 32);
  
  // Rummy placeholder
  const rummyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  rummyGraphics.fillStyle(0x8b4513); // Brown
  rummyGraphics.fillRect(0, 0, 48, 48);
  rummyGraphics.fillStyle(0x000000); // Eyes
  rummyGraphics.fillRect(14, 18, 6, 6);
  rummyGraphics.fillRect(28, 18, 6, 6);
  rummyGraphics.generateTexture('rummy-placeholder', 48, 48);
  
  // Enemy placeholder
  const enemyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  enemyGraphics.fillStyle(0xff0000); // Red
  enemyGraphics.fillRect(0, 0, 32, 32);
  enemyGraphics.generateTexture('enemy-placeholder', 32, 32);
  
  // Collectible placeholders
  const heartGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  heartGraphics.fillStyle(0xff0000);
  heartGraphics.fillCircle(8, 8, 6);
  heartGraphics.generateTexture('heart-full', 16, 16);
  
  const crystalGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  crystalGraphics.fillStyle(0xffd700);
  crystalGraphics.fillCircle(8, 8, 6);
  crystalGraphics.generateTexture('crumb-crystal', 16, 16);
  
  // UI placeholders
  const heartEmptyGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  heartEmptyGraphics.lineStyle(2, 0xff0000);
  heartEmptyGraphics.strokeCircle(8, 8, 6);
  heartEmptyGraphics.generateTexture('heart-empty', 16, 16);
  
  const itemSlotGraphics = this.make.graphics({ x: 0, y: 0, add: false });
  itemSlotGraphics.fillStyle(0x333333);
  itemSlotGraphics.fillRect(0, 0, 32, 32);
  itemSlotGraphics.lineStyle(2, 0xffa500);
  itemSlotGraphics.strokeRect(0, 0, 32, 32);
  itemSlotGraphics.generateTexture('item-slot', 32, 32);
}

SECTION 13: DEVELOPMENT PHASES
Phase 1: Project Setup & Core Systems (Week 1)
Goals:

Set up Replit environment
Configure Phaser 3 with Vite
Create basic file structure
Implement placeholder graphics
Test basic game loop

Tasks:

Create Replit project (Node.js template)
Install dependencies: npm install phaser@3.60.0 vite
Create vite.config.js and index.html
Set up /src and /public directories
Create config.js with game constants
Create main.js with scene imports
Implement BootScene and PreloadScene
Add placeholder asset generation
Create basic GameScene with colored rectangle player
Test movement with arrow keys

Deliverable:

Player can move a colored rectangle around a blank screen with WASD/arrows
Game runs without errors in Replit preview

Testing:

Character moves in 8 directions
Movement is smooth at 60 FPS
No console errors


Phase 2: Player & Character Systems (Week 2)
Goals:

Implement complete Player base class
Create Pip and Rummy child classes
Add combat system (attack, roll)
Implement character-specific abilities
Create character selection screen

Tasks:

Build Player.js with full movement logic
Implement attack system with hitboxes
Add roll/dodge with invulnerability
Create Pip.js with dash ability
Create Rummy.js with spin ability
Build CharacterSelectScene with stats display
Implement character switching between scenes
Add visual feedback (slash effects, trails)
Create HUD with health display
Test both characters thoroughly

Deliverable:

Both characters playable with distinct feel
Combat feels responsive
Character selection works smoothly

Testing:

Pip dashes correctly with cooldown
Rummy spins and hits multiple enemies
Health system works
Invulnerability frames prevent damage


Phase 3: First Level - Sweetport Harbor (Week 3)
Goals:

Create first complete level with tilemap
Implement enemy AI
Add collectibles system
Create boss battle
Implement save system

Tasks:

Design Sweetport Harbor in Tiled (or create programmatically)
Load tilemap in GameScene
Set up collision layers
Create Enemy base class
Implement StaleSentry enemy
Add collectible spawning (hearts, crystals)
Create BrinebornBulwark boss
Implement boss health bar
Add SaveSystem for progress tracking
Test full level flow

Deliverable:

Complete playable level from start to boss
Enemies patrol and attack
Boss has multiple attack patterns
Progress saves

Testing:

Can complete level start to finish
All collectibles are reachable
Boss is beatable but challenging
Save/load works correctly


Phase 4: World Expansion (Week 4-5)
Goals:

Add Gilded Empire hub area
Implement NPC dialogue system
Add quest system
Create Spice Forest with Hookshot dungeon
Implement item-based progression

Tasks:

Create Gilded Empire tilemap
Build DialogueSystem for NPC conversations
Implement QuestSystem
Add NPCs with dialogue trees
Create Spice Forest area
Design Spice Caverns mini-dungeon
Implement Hookshot item mechanics
Add grapple points to levels
Create region transition system
Implement Lantern item for dark areas

Deliverable:

Two additional regions playable
NPCs give quests
Hookshot works and unlocks new areas
Regions connect seamlessly

Testing:

Quest tracking works
Dialogue displays correctly
Hookshot grapples to correct points
Region transitions don't break game state


Phase 5: Additional Regions & Content (Week 5-6)
Goals:

Add Rum-Navy Archipelagos
Create Borderlands of Remix
Implement Marchioness of Mold boss
Add all collectibles (heart pieces, recipe pages)
Create shop system

Tasks:

Design and implement Archipelagos tilemap
Create water-based mechanics
Build Sunken Cellar dungeon
Implement MarchionessMold boss (3 phases)
Create Borderlands tilemap with experimental feel
Add Hidden Shop with item purchases
Place all 28 heart pieces in levels
Place all 25 recipe pages
Implement ItemSystem for equipment
Add Crumb Boots and Rum Bottle items

Deliverable:

Four regions fully playable
Second major boss implemented
All collectibles placed
Shop functional

Testing:

All heart pieces are collectible
Recipe pages track correctly
Boss phases work without bugs
Shop purchases update inventory


Phase 6: Final Dungeon & Boss (Week 6-7)
Goals:

Create Glacé Citadel (5 floors)
Implement Fractured Primordial final boss
Add all 6 Spice Runes to progression
Create victory sequence
Implement true ending requirements

Tasks:

Design 5-floor Glacé Citadel
Add puzzle rooms per floor
Implement boss rematches
Create FracturedPrimordial with 4 phases
Add Grand Duke protection sequence
Implement standard ending
Add true ending conditions check
Create victory cutscene
Implement New Game+ unlock
Add completion stats tracking

Deliverable:

Final dungeon completable
Final boss challenging but fair
Both endings implemented
Game completion tracked

Testing:

Can complete game start to finish
Final boss phases work correctly
True ending triggers with requirements met
Completion updates website unlock


Phase 7: Website Integration (Week 7)
Goals:

Create game website
Implement guide unlock system
Add progress tracking
Connect game to website

Tasks:

Build index.html with game embed
Create guide.html with full strategy guide
Implement styles.css
Add script.js for unlock logic
Implement postMessage communication
Add progress percentage tracking
Create completion modal
Test unlock system
Write all guide content
Deploy website

Deliverable:

Website hosts game
Guide unlocks on completion
Progress tracked visually

Testing:

Game embeds correctly
Progress updates in real-time
Guide unlocks at 100% completion
All guide content is accurate


Phase 8: Polish & Testing (Week 8)
Goals:

Bug fixing
Balance tuning
Audio implementation
Visual polish
Performance optimization

Tasks:

Playtest entire game multiple times
Fix all critical bugs
Balance enemy health/damage
Tune boss difficulty
Add all sound effects
Implement music system with transitions
Add particle effects
Polish UI elements
Optimize performance (60 FPS target)
Final QA pass

Deliverable:

Polished, bug-free game
Balanced difficulty curve
Complete audio experience
Smooth performance

Testing:

Complete full playthroughs with both characters
Test all edge cases
Verify all collectibles
Ensure no softlocks exist


SECTION 14: TESTING CHECKLIST
Core Systems Testing
Movement & Controls

 Player moves in all 8 directions smoothly
 Diagonal movement is normalized (not faster)
 Arrow keys and WASD both work
 Character faces correct direction when moving
 Movement stops when no keys pressed
 Collision with walls prevents movement
 Player stays within world bounds

Combat System

 Attack button (Z) triggers attack
 Attack creates hitbox in facing direction
 Enemies take damage when hit
 Attack cooldown prevents spam
 Visual slash effect appears
 Attack sound plays
 Damage numbers are correct

Roll/Dodge System

 Roll button (C) triggers roll
 Roll moves player in facing direction
 Roll duration is correct (~400ms)
 Invulnerability during roll works
 Roll cooldown prevents spam
 Dust trail effect appears
 Can't roll during attack


Character-Specific Testing
Pip Pocketloaf

 Starting health is 6 HP (3 hearts)
 Movement speed is noticeably faster than Rummy
 Attack damage is 8
 Attack range is 24 pixels
 Dash ability (Shift) works
 Dash speed is 300
 Dash duration is 200ms
 Dash cooldown is 1 second
 Dash creates golden trail effect
 Can dash through weak obstacles
 All Pip animations play correctly

Captain Rummy Nightwave

 Starting health is 10 HP (5 hearts)
 Movement speed is slower than Pip
 Attack damage is 12
 Attack range is 32 pixels
 Spin ability (Shift) works
 Spin duration is 800ms
 Spin cooldown is 3 seconds
 Spin damages all nearby enemies
 Spin can break obstacles
 Damage reduction (20%) applies to all hits
 All Rummy animations play correctly


Enemy AI Testing
Stale Sentry

 Patrols back and forth correctly
 Detects player within range (120 pixels)
 Chases player when detected
 Attacks when in range (40 pixels)
 Telegraph attack before lunging
 Returns to patrol after player leaves range
 Takes damage from player attacks
 Knockback works correctly
 Dies at 0 health
 Drops loot (30% chance)

Mold Slime

 Idles and jumps periodically
 Jumps toward player when nearby
 Contact damage works
 Jump timing is correct (2 second intervals)
 Squash/stretch animation on jump
 Takes damage from attacks
 Dies correctly
 Drops loot


Boss Testing
Brineborn Bulwark

 Boss health bar appears
 Boss name displays correctly
 Phase 1 attacks work (Ground Slam, Barrel Toss, Charge)
 Phase 2 triggers at 60% HP
 Salt Spray attack works in Phase 2
 All attacks telegraph clearly
 Boss takes damage from player
 Phase transitions have visual effects
 Boss dies at 0 HP
 Death animation plays
 Drops correct rewards (Rune, Heart Container, Crystals)
 Victory sequence triggers

Marchioness of Mold

 All 3 phases work correctly
 Phase transitions at correct HP thresholds (75%, 50%)
 All attacks function (Jewel Barrage, Glaze Wave, etc.)
 Arena changes in Phase 2 (shrinking floor)
 Mirror Image clones work
 Corruption Aura damages over time
 Dash Attack hits correctly
 Boss can be defeated
 Drops correct rewards

Fractured Primordial (Final Boss)

 All 3 forms work (Perfectionist, Devourer, Void)
 Phase 1 attacks work (Geometric Barrage, Reality Shift, Perfect Order)
 Phase 2 attacks work (Vortex, Spores, Devour, Golems)
 Phase 3 works in darkness with audio cues
 Phase 4 cycles through forms
 Grand Duke protection sequence works
 Must protect Duke for 30 seconds
 Final QTE sequence works
 Victory triggers correct ending
 True ending triggers if requirements met


Item & Progression Testing
Hookshot

 Obtained from Spice Caverns boss
 Grapples to designated points
 Player moves to grapple target
 Can pull objects
 Stuns enemies briefly
 Sound effect plays
 Works in all regions after obtaining

Lantern

 Obtained from Lost Archives quest
 Illuminates dark areas
 Reveals hidden messages
 Shadow enemies flee from light
 Can light torches
 Works correctly in dungeons

Compass

 Obtained from Nessa's quest
 Shows dungeon maps
 Marks treasure chests
 Points to objectives
 Reveals hidden rooms

Crumb Boots

 Purchasable from Hidden Shop for 500 crystals
 Increases movement speed by 20%
 Prevents crumbling platforms from collapsing
 Reduces knockback
 Allows small gap jumping

Rum Bottle

 Obtained from Island Oracles
 Stores 1 healing potion initially
 Heals 3 hearts when used
 Can refill at healing fountains
 Upgradeable to store 3 potions


Collectibles Testing
Heart Pieces (28 total)

 All 28 are placed in world
 4 pieces = 1 heart container
 Collecting increases max health by 2
 Heart piece count saves
 Each region has correct count:

 Sweetport: 4
 Gilded Empire: 6
 Spice Forest: 7
 Archipelagos: 5
 Borderlands: 3
 Glacé Citadel: 3



Recipe Pages (25 total)

 All 25 are placed in world
 Collection tracks correctly
 Each page has lore text
 Required for true ending
 Count saves

Crumb Crystals

 Drop from enemies (30% chance)
 Can be spent in shops
 Counter updates in UI
 Persist through save/load

Spice Runes (6 total)

 Rune of Warmth (Sweetport boss)
 Rune of Preservation (Empire quest)
 Rune of Spirits (Archipelagos boss)
 Rune of Knowledge (Sorcha's trial)
 Rune of Chaos (Borderlands challenge)
 Rune of Unity (Glacé Citadel)
 All 6 required for final dungeon


Quest System Testing
Main Quests

 Chapter 1: Great Crumbling investigation works
 Chapter 2: Emperor's Audience works
 Chapter 3: Guild's Secret works
 Chapter 4: Rum Oracle's Vision works
 Chapter 5: Borderlands Chaos works
 Chapter 6: Final Ascent works
 Quest log updates correctly
 Quest objectives track

Side Quests

 Lost Merchant's Cargo (Sweetport)
 Recipe Collector (all regions)
 Rum Ritual (Archipelagos)
 Nessa's ingredients (Spice Forest)
 All side quests give correct rewards
 Can complete in any order


Save System Testing
Save Functionality

 Game saves progress automatically
 Manual save works from menu
 Save includes all data:

 Character choice
 Current region
 Player stats (health, max health, crystals)
 Inventory items
 Quest progress
 Collectibles found
 Unlocked regions
 Fast travel points


 Multiple save slots work
 Load game restores exact state
 Corruption handling works
 Can delete save data


UI/HUD Testing
Health Display

 Shows correct number of hearts
 Full hearts show when at max HP
 Half hearts show correctly
 Empty hearts show when damaged
 Updates in real-time when damaged/healed
 Increases when max health increases

Item Display

 Shows equipped item
 Item icon displays correctly
 "X" key indicator shows
 Updates when item changed

Counters

 Crumb Crystals counter shows correct amount
 Spice Runes counter shows correct amount
 Both update in real-time

Menus

 Pause menu opens with ESC
 Inventory screen works
 Map screen works
 Settings work
 Can resume from pause


Performance Testing
Frame Rate

 Maintains 60 FPS in normal gameplay
 No drops during heavy combat
 Boss fights maintain 60 FPS
 No memory leaks over extended play

Loading

 Initial load time under 10 seconds
 Region transitions are smooth
 No stuttering when spawning enemies
 Audio loads without delays


Website Integration Testing
Game Embed

 Game loads in iframe
 Controls work in embedded version
 Full screen option works
 No CORS issues

Progress Tracking

 Progress percentage calculates correctly
 Updates in real-time during gameplay
 Displays on main page
 Displays on guide page when locked

Guide Unlock

 Guide is locked initially
 Guide link shows lock icon
 Completion triggers unlock
 Unlock persists in localStorage
 Guide content becomes visible
 Completion modal appears
 Can navigate to guide from modal

PostMessage Communication

 Game sends progress updates
 Website receives messages
 Completion message triggers unlock
 Save data syncs if needed


Final QA Checklist
Critical Bugs (Must Fix)

 No game-breaking bugs
 No softlocks (stuck states)
 No crashes
 No data corruption
 No infinite loops

Gameplay Flow

 Can complete game start to finish with both characters
 All regions accessible
 All items obtainable
 All bosses beatable
 Both endings achievable

Balance

 Difficulty curve feels appropriate
 Early game isn't too hard
 Late game provides challenge
 Both characters feel viable
 Bosses are challenging but fair

Polish

 All animations work
 All sounds play correctly
 Music transitions smoothly
 UI is readable
 Text has no typos
 Visual effects enhance gameplay


QUICK START INSTRUCTIONS FOR REPLIT
Immediate Setup (5 minutes)

Create New Repl

Template: "Node.js" or "HTML, CSS, JS"
Name: fructasia-game


Install Dependencies

bash   npm init -y
   npm install phaser@3.60.0 vite

Create Core Files

Copy vite.config.js from Section 2
Copy index.html from Section 4
Create /src/main.js and /src/config.js from Section 4


Add to package.json scripts:

json   "scripts": {
     "dev": "vite",
     "build": "vite build"
   }

Run Game

bash   npm run dev

Test in Replit Webview

Click "Run" or use preview pane
Should see blank game window



First Milestone (Day 1)
Goal: Get a colored rectangle moving on screen

Create src/scenes/BootScene.js (copy from Section 5)
Create src/scenes/PreloadScene.js with placeholder generation
Create src/scenes/GameScene.js with basic player rectangle
Add scenes to main.js imports
Test: Rectangle moves with arrow keys

Build Order
Week 1: Core systems + movement
Week 2: Combat + characters
Week 3: First level + boss
Week 4: World expansion
Week 5: More regions + content
Week 6: Final dungeon + boss
Week 7: Website + guide
Week 8: Polish + testing

FINAL NOTES
Communication Between Game and Website
In your game code, add this to send progress:
javascript// After defeating a boss or completing major milestone
const progress = calculateProgress(); // 0-100
window.parent.postMessage({
  type: 'progress',
  value: progress
}, '*');

// When game is completed
window.parent.postMessage({
  type: 'completed'
}, '*');
Progress Calculation Example
javascriptfunction calculateProgress() {
  let total = 0;
  let completed = 0;
  
  // Main quests (40% of progress)
  const mainQuests = 6;
  const completedMain = Object.values(window.gameData.quests)
    .filter(q => q.status === 'completed' && q.isMain).length;
  completed += (completedMain / mainQuests) * 40;
  
  // Bosses (30% of progress)
  const bosses = 3;
  const defeatedBosses = window.gameData.bossesDefeated || 0;
  completed += (defeatedBosses / bosses) * 30;
  
  // Collectibles (30% of progress)
  const heartPieces = window.gameData.playerStats.heartPiecesCollected || 0;
  completed += (heartPieces / 28) * 15;
  
  const recipePages = window.gameData.playerStats.recipePagesCollected?.length || 0;
  completed += (recipePages / 25) * 15;
  
  return Math.floor(completed);
}

