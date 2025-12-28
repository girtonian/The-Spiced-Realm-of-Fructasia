fructasia-adventure/
├── index.html
├── package.json
├── vite.config.js
├── .replit
│
├── public/
│   ├── assets/
│   │   ├── sprites/
│   │   │   ├── characters/
│   │   │   │   ├── pip-walk.png (32x32, 4-8 frames)
│   │   │   │   ├── pip-attack.png
│   │   │   │   ├── pip-roll.png
│   │   │   │   ├── rummy-walk.png (48x48, 4-8 frames)
│   │   │   │   ├── rummy-attack.png
│   │   │   │   └── rummy-roll.png
│   │   │   │
│   │   │   ├── enemies/
│   │   │   │   ├── stale-sentry.png
│   │   │   │   ├── mold-slime.png
│   │   │   │   ├── crumb-bat.png
│   │   │   │   └── rotten-roller.png
│   │   │   │
│   │   │   ├── npcs/
│   │   │   │   ├── sunny-aurelia.png
│   │   │   │   ├── grand-duke.png
│   │   │   │   ├── merchant.png
│   │   │   │   └── villagers.png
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
│   │   │       └── collectibles.png
│   │   │
│   │   ├── tilesets/
│   │   │   ├── sweetport-tiles.png (16x16 tiles)
│   │   │   ├── empire-tiles.png
│   │   │   ├── archipelago-tiles.png
│   │   │   ├── forest-tiles.png
│   │   │   ├── borderlands-tiles.png
│   │   │   ├── citadel-tiles.png
│   │   │   └── dungeon-tiles.png
│   │   │
│   │   ├── ui/
│   │   │   ├── hearts.png
│   │   │   ├── item-slots.png
│   │   │   ├── map-icons.png
│   │   │   ├── dialogue-box.png
│   │   │   └── menu-elements.png
│   │   │
│   │   ├── particles/
│   │   │   ├── crumb-dust.png
│   │   │   ├── rum-splash.png
│   │   │   └── magic-sparkle.png
│   │   │
│   │   └── audio/
│   │       ├── music/
│   │       │   ├── overworld-theme.mp3
│   │       │   ├── sweetport-theme.mp3
│   │       │   ├── dungeon-theme.mp3
│   │       │   └── boss-theme.mp3
│   │       │
│   │       └── sfx/
│   │           ├── sword-slash.wav
│   │           ├── item-get.wav
│   │           ├── door-open.wav
│   │           ├── puzzle-solve.wav
│   │           └── footsteps.wav
│   │
│   └── maps/
│       ├── overworld.json (Tiled JSON)
│       ├── sweetport-harbor.json
│       ├── gilded-empire.json
│       ├── rum-archipelago.json
│       ├── spice-forest.json
│       ├── borderlands.json
│       ├── glace-citadel.json
│       │
│       └── dungeons/
│           ├── crumbling-docks.json
│           ├── mold-manor.json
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
    │   ├── GameScene.js (main gameplay)
    │   ├── WorldMapScene.js
    │   ├── DungeonScene.js
    │   ├── BattleScene.js (boss fights)
    │   ├── PauseMenuScene.js
    │   ├── InventoryScene.js
    │   └── GameOverScene.js
    │
    ├── entities/
    │   ├── Player.js
    │   ├── Pip.js
    │   ├── Rummy.js
    │   ├── Enemy.js
    │   ├── NPC.js
    │   ├── Boss.js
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
    │   ├── ShopInterface.js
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