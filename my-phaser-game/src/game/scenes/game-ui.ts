import { Scene } from "phaser";
import { levels } from "./utils/constants";

export class GameUi extends Scene {
  scoreText: any;

  constructor() {
    super(levels.gameUi);
  }

  create() {
    this.registry.events.on("changedata-score", this.updateScore, this);

    this.scoreText = this.add.text(10, 10, "Score: 0", {
      fontFamily: "Arial Black",
      fontSize: 32,
      color: "#ffffff",
    });
  }

  updateScore(_parent: any, value: number) {
    this.scoreText.text = `Score: ${value}`;
    console.log("scoreUpdated")
  }
}
