const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 450,
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 800 },
      debug: false
    }
  },
  scene: [BootScene, PlayScene]
};

const game = new Phaser.Game(config);

