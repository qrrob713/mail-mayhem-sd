class BootScene extends Phaser.Scene {
  constructor() {
    super('BootScene');
  }

  preload() {
    this.load.spritesheet('mailman', 'assets/sprites/mailman.png', {
      frameWidth: 32,
      frameHeight: 32
    });

    this.load.image('ground', 'assets/tiles/ground.png');
    this.load.image('envelope', 'assets/sprites/envelope.png');
    this.load.image('trashcan', 'assets/sprites/trashcan.png');
    this.load.image('leafpile', 'assets/sprites/leafpile.png');
    this.load.image('dog', 'assets/sprites/dog.png');
  }

  create() {
    this.scene.start('PlayScene');
  }
}
