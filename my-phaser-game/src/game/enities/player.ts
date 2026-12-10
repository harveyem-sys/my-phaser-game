import { Scene, Physics, Scenes, GameObjects } from "phaser";


export class Player extends Physics.Arcade.Sprite {
    cursors:any;
    
    constructor(
        scene: Scene, 
        x: number, 
        y: number, 
        texture: string = "dude"
    ) {
        super(scene, x, y , texture);


        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.cursors = scene.input.keyboard?.createCursorKeys();

        this.setBounce(0.2);
        this.setCollideWorldBounds(true);

        // hooks into our scenes update
        scene.events.on(Scenes.Events.UPDATE, this.updatePlayer, this);
        
        // stops listening when scene is destroyed
        this.once(GameObjects.Events.DESTROY, () => {
            scene.events.off(Scenes.Events.UPDATE, this.updatePlayer, this);
        })
    }

    private updatePlayer() {
        const{ left, right, up} = this.cursors;

    if (left.isDown) {
      this.setVelocityX(-160);
      this.anims.play("left", true);
    } else if (right.isDown) {
      this.setVelocityX(160);
      this.anims.play("right", true);
    } else {
      this.setVelocityX(0);
      this.anims.play("turn");
    }

    if (up.isDown && this.body!.touching.down) {
      this.setVelocityY(-330);
    }
  }
}