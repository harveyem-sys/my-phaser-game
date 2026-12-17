import { MainGame } from "./scenes/main-game";
import { GameOver } from "./scenes/game-over";
import { AUTO, Game, Scale, Types } from "phaser";
import { GameUi } from "./scenes/game-ui";
import { PreLoader } from "./scenes/pre-loader";
import { Level02 } from "./scenes/level-02";
import { Level03 } from "./scenes/leve-03";
import { Level05 } from "./scenes/level-05";
import { Level04 } from "./scenes/level-04";

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
  type: AUTO,
  width: 800,
  height: 600,
  parent: "game-container",
  backgroundColor: "#028af8",
  scale: {
    mode: Scale.FIT,
    autoCenter: Scale.CENTER_BOTH,
  },
  physics: {
    default: "arcade",
    arcade: {
      gravity: { x: 0, y: 300 },
      debug: false,
    },
  },
  scene: [PreLoader, MainGame, Level02, Level03, Level04, Level05, GameUi, GameOver, ],
};

const StartGame = (parent: string) => {
  return new Game({ ...config, parent });
};

export default StartGame;
