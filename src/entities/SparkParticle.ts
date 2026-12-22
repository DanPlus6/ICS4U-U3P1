import type { Sprite } from "../graphics/Sprite";
import { RealParticle } from "./RealParticle";

/** Class for the particle to turn on the Campfire */
export class SparkParticle extends RealParticle{
        /**
         * Creates the SparkParticle
         * @param x The x coordinate
         * @param y The y coordinate
         * @param v The velocity of the particle
         * @param rotAngle The rotation of where particle is being shot
         * @param life The total life of the particle
         * @param sprites The sprites of the particle
         * @param zIdx The render layer of the particle
         * @param rw The width of the particle
         * @param rh The height of the particle
         */
        constructor(x: number, y: number, v: number, rotAngle: number, life: number, sprites: [Sprite, ...Sprite[]], zIdx: number, rw: number, rh: number){
                let vy: number = v*Math.sin(rotAngle);
                let vx: number = v*Math.cos(rotAngle);
                super(x, y, vx, vy, life, sprites, zIdx, rw, rh);
        }

        /** Get if the spark particle can ignite the campfire */
        public get canIgniteCampfire(): boolean{
                return true;
        }

        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
        }
        public override interact(o: object): void {
                console.error(`Does not interact with other objects`);
        }
}