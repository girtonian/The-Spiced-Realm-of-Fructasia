import Phaser from 'phaser';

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
  scene: [],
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
  PLAYER: 20,
  ENEMIES: 15,
  PROJECTILES: 25,
  EFFECTS: 30,
  UI: 100
};