class PlayScene extends Phaser.Scene {
  constructor() {
    super('PlayScene');
    this.envelopeCount = 0;
  }

  create() {
    // Ground
    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 430, 'ground').setScale(2).refreshBody();

    // Player
    this.player = this.physics.add.sprite(100, 350, 'mailman');
    this.player.setCollideWorldBounds(true);

    // Simple animations 
    this.anims.create({
      key: 'run',
      frames: this.anims.generateFrameNumbers('mailman', { start: 0, end: 5 }),
      frameRate: 10,
      repeat: -1
    });

    this.anims.create({
      key: 'idle',
      frames: [{ key: 'mailman', frame: 0 }],
      frameRate: 1
    });

    this.anims.create({
      key: 'jump',
      frames: [{ key: 'mailman', frame: 2 }],
      frameRate: 1
    });

    // Collisions
    this.physics.add.collider(this.player, this.platforms);

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();

    // Envelopes group
    this.envelopes = this.physics.add.group();
    this.spawnEnvelope(300, 350);
    this.spawnEnvelope(500, 350);

    this.physics.add.overlap(
      this.player,
      this.envelopes,
      this.collectEnvelope,
      null,
      this
    );

    // Hazards
    this.trashcans = this.physics.add.group();
    this.leafpiles = this.physics.add.group();
    this.dogs = this.physics.add.group();

    this.spawnTrashcan(400, 380);
    this.spawnLeafpile(600, 380);

    this.physics.add.collider(this.trashcans, this.platforms);
    this.physics.add.collider(this.leafpiles, this.platforms);
    this.physics.add.collider(this.dogs, this.platforms);

    // Player vs hazards
    this.physics.add.overlap(this.player, this.trashcans, this.hitHazard, null, this);
    this.physics.add.overlap(this.player, this.leafpiles, this.hitHazard, null, this);
    this.physics.add.overlap(this.player, this.dogs, this.hitDog, null, this);

    // UI text
    this.envelopeText = this.add.text(16, 16, 'Envelopes: 0', {
      fontSize: '18px',
      fill: '#ffffff'
    }).setScrollFactor(0);

    // Throw Key
    this.throwKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.SPACE);

    // Package Group
    this.packages = this.physics.add.group({
        allowGravity: true,
        bounceX: 0.2,
        bounceY: 0.2
    })

    // Throw Animation
    this.anims.create({
        key: 'throw',
        frames: this.anims.genaerateFrameNumbers('mailman', {start: 6, end: 9}),
        frameRate: 12,
        repeat: 0
    });

    

  }

  update() {
    // Movement
    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-200);
      this.player.anims.play('run', true);
      this.player.flipX = true;
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(200);
      this.player.anims.play('run', true);
      this.player.flipX = false;
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play('idle', true);
    }

    // Jump
    if (this.cursors.up.isDown && this.player.body.touching.down) {
      this.player.setVelocityY(-450);
      this.player.anims.play('jump', true);
    }

    // Simple dog AI: chase player
    this.dogs.children.iterate(dog => {
      if (!dog) return;
      const speed = 120;
      if (dog.x < this.player.x) {
        dog.setVelocityX(speed);
        dog.flipX = false;
      } else {
        dog.setVelocityX(-speed);
        dog.flipX = true;
      }
    });
  }

  // Spawners
  spawnEnvelope(x, y) {
    const env = this.envelopes.create(x, y, 'envelope');
    env.setBounce(0.2);
  }

  spawnTrashcan(x, y) {
    const t = this.trashcans.create(x, y, 'trashcan');
    t.setImmovable(true);
  }

  spawnLeafpile(x, y) {
    const l = this.leafpiles.create(x, y, 'leafpile');
    l.setImmovable(true);
  }

  spawnDog(x, y) {
    const d = this.dogs.create(x, y, 'dog');
    d.setCollideWorldBounds(true);
  }

  // Envelope collection
  collectEnvelope(player, envelope) {
    envelope.disableBody(true, true);
    this.envelopeCount += 1; // later: apply double-envelope power-up
    this.envelopeText.setText('Envelopes: ' + this.envelopeCount);
  }

  // Hazard hit
  hitHazard(player, hazard) {
    // Knockback or reduce health; for now just tint
    player.setTint(0xff0000);
    this.time.delayedCall(200, () => player.clearTint());
  }

  hitDog(player, dog) {
    // Stronger reaction
    player.setTint(0xff8800);
    this.time.delayedCall(300, () => player.clearTint());
  }
}
