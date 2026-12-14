import { Vec2 } from "../utils/Vec2.js"

export class Kinematic2D {
    private position: Vec2;
    private velocity: Vec2;
    private angle: number;

    constructor(position: Vec2, velocity: Vec2){
        this.position = position;
        this.velocity = velocity;

        this.angle = Math.atan2(velocity.y, velocity.x);
    }

    public update(): void {
        this.position.x += this.velocity.x;
        this.position.y += this.velocity.y;

        this.angle = Math.atan2(this.velocity.y,this.velocity.x);
    }
}