import { Scene } from "phaser";

export class GameOver extends Scene {
    constructor(){
        super("GameOver");
    }

    create() {

        let gameOverText = this.add.text(400, 300, "Game Over", 
            {
                fontFamily: "Arial Black",
                fontSize: 64,
                stroke: "#000000",
                strokeThickness: 6,
                shadow: {
                    color: "#000000",
                    offsetX: 5,
                    offsetY: 5,
                    blur: 0.5,
                }
        });

        gameOverText.setOrigin(0.5)
    }

}