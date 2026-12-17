import { Math } from "phaser";
import { levels } from "./utils/constants";
import { Player } from "../enities/player";
import { BaseLevel } from "./base-level";

export class MainGame extends BaseLevel {
  constructor() {
    super(levels.level01);
    this.nextLevel = levels.level02;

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

    this.enemies = this.physics.add.group();
    this.spawnSpike(400, 377);
    this.spawnYellowMonster();
    this.spawnRedMonster();

    this.movingPlatforms = this.physics.add.group();
    this.creatMovingPlatform(400, 400);

    this.player = new Player(this, 400, 500);

    this.setupColliders();

    this.scene.launch(levels.gameUi);
  }

  update(_time: number, _delta: number): void {
    if (this.isGameOver) {
      this.scene.start(levels.gameOver);
    }

    this.updateMovingPlatforms();
  }
}
