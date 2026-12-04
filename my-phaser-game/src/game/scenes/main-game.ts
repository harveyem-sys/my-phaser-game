import { Scene, Math } from "phaser";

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
    super("MainGame");

    console.log("MainGame constuctor");
  }

  init() {
    this.registry.set("score", 0);
  }

  // provided by phaser, preloads assets like images
  preload() {
    this.load.image("sky", "assets/sky.png");
    this.load.image("ground", "assets/platform.png");
    this.load.image("star", "assets/star.png");
    this.load.spritesheet("dude", "assets/dude.png", {
      frameWidth: 32,
      frameHeight: 48,
    });

    this.load.atlas("blocks", "assets/blocks.png", "assets/blocks.json");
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

    this.scene.launch("GameUi");
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start("GameOver");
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
    star.disableBody(true, true);
    this.registry.inc("score", 1);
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

    this.anims.create({
      key: "left",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 0,
        end: 3,
      }),
      repeat: -1,
      frameRate: 10,
    });

    this.anims.create({
      key: "turn",
      frames: [
        {
          key: "dude",
          frame: 4,
        },
      ],
      frameRate: 20,
    });

    this.anims.create({
      key: "right",
      frames: this.anims.generateFrameNumbers("dude", {
        start: 5,
        end: 8,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.cursors = this.input.keyboard?.createCursorKeys();
  }
}
