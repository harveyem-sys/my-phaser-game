import { Scene, Math } from "phaser";
import { levels } from "./utils/constants";

export class MainGame extends Scene {
  player: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  platforms: any;
  stars: any;
  movingPlatform: any;
  saws: any;
  saw: any;

  isGameOver: boolean = false;

  //this is for input from keyboard
  cursors: any;

  constructor() {
    super(levels.level01);

    console.log("MainGame constuctor");
  }


  create() {
    this.add.image(400, 300, "sky");

    this.platforms = this.physics.add.staticGroup();
    //main gorund
    this.platforms.create(400, 568, "ground").setScale(2).refreshBody();

    this.stars = this.physics.add.group({
      key: "star",
      repeat: 11,
      setXY: { x: 12, y: 0, stepX: 70 },
    });

    for (const star of this.stars.getChildren()) {
      star.setBounceY(Math.FloatBetween(0.4, 0.8));
    }

    this.saws = this.physics.add.group();
    this.spawnSaw();

    this.movingPlatform = this.physics.add.image(400, 400, "ground");

    this.movingPlatform.setImmovable(true);
    this.movingPlatform.body.allowGravity = false;
    this.movingPlatform.setVelocityX(50);

    this.createPlayer();

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.collider(this.player, this.movingPlatform);
    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.collider(this.stars, this.movingPlatform);
    this.physics.add.collider(this.saws, this.platforms);
    this.physics.add.collider(this.saws, this.movingPlatform);

    this.physics.add.overlap(
      this.player,
      this.stars,
      this.collectStar,
      undefined,
      this,
    );

    this.physics.add.overlap(
      this.player,
      this.saws,
      this.playerHit,
      undefined,
      this,
    );

    this.scene.launch(levels.gameUi);
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }

    const { left, right, up } = this.cursors;

    this.updatePlayer(left, right, up);

    if (this.movingPlatform.x >= 500) {
      this.movingPlatform.setVelocityX(-50);
    } else if (this.movingPlatform.x <= 300) {
      this.movingPlatform.setVelocityX(50);
    }
  }

  private updatePlayer(left: any, right: any, up: any) {
    if (left.isDown) {
      this.player.setVelocityX(-160);
      this.player.anims.play("left", true);
    } else if (right.isDown) {
      this.player.setVelocityX(160);
      this.player.anims.play("right", true);
    } else {
      this.player.setVelocityX(0);
      this.player.anims.play("turn");
    }

    if (up.isDown && this.player.body.touching.down) {
      this.player.setVelocityY(-330);
    }
  }

  collectStar(_player: any, star: any): void {
    star.destroy();
    this.registry.inc("score", 1);

    let stars =this.stars.getChildren();
    if(stars.length == 0) {
      this.scene.start(levels.level02)
    }
  }

  playerHit(_player: any, _enemy: any) {
    //debugger;
    console.log("Player Hit!");
    this.isGameOver = true;
  }

  spawnSaw(): void {
    const saw = this.saws.create(400, 200, "blocks", "saw");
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
}
