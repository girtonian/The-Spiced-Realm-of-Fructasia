import Phaser from 'phaser';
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
      this.anims.play(`${prefix}-roll-${this.facing}`, true);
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
    this.scene.itemSystem.useItem(this.equippedItem, this);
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

    // Check death
    if (this.health <= 0) {
      this.die();
    }
  }

  heal(amount) {
    this.health = Math.min(this.health + amount, this.maxHealth);
    this.scene.events.emit('playerHealthChanged', this.health, this.maxHealth);
    this.scene.sound.play('heal', { volume: 0.3 });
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
    this.scene.inventorySystem.addItem(itemKey);
    this.scene.sound.play('item-get', { volume: 0.5 });
  }

  increaseMaxHealth(amount = 1) {
    this.maxHealth += amount;
    this.health = this.maxHealth;
    this.scene.events.emit('playerHealthChanged', this.health, this.maxHealth);
  }
}


