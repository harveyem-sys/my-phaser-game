import { Scene, Math } from "phaser";

export class BaseLevel extends Scene {
  player: any; //Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  platforms: any;
  stars: any;
  movingPlatform: any;
  enemies: any;
  isGameOver: boolean = false;
  cursors: any;
  nextLevel: string;

  steupColliders() {
    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.player, this.movingPlatform);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.stars, this.movingPlatform);
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.collider(this.enemies, this.movingPlatform);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.enemies,
      this.playerHit,
      undefined,
      this,
    );
  }

  collectStar(_player: any, star: any): void {
    star.destroy();
    this.registry.inc("score", 1);
  }

  playerHit(_player: any, _enemy: any) {
    //debugger;
    console.log("Player Hit!");
    this.isGameOver = true;
  }

  spawnSaw(): void {
    const saw = this.enemies.create(400, 200, "blocks", "saw");
    saw
      .setScale(0.25)
      .setCollideWorldBounds(true)
      .setVelocityX(Math.Between(-500, 500))
      .setVelocityY(Math.Between(-500, 500))
      .setBounce(1);

    saw.body.setAllowGravity(false);
  }

  createPlayer() {
    this.player = this.physics.add.sprite(400, 400, "dude");
    this.player.setBounce(0.2);
    this.player.setCollideWorldBounds(true);

    this.cursors = this.input.keyboard?.createCursorKeys();
  }

  spawnSpike(x: number, y: number): void {
    const spikes = this.enemies.create(x, y, "blocks", "tallspikes");
    spikes.setScale(0.25);
    spikes.body.setAllowGravity(false);
  }
}
