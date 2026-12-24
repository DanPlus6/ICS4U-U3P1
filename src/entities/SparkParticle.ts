import { RenderableEntity } from "./RenderableEntity.js";

/** Class for the particles that come out of the FlintAndSteel */
export class SparkParticle extends RenderableEntity{
        /** The width of the SparkParticle as a viewport fraction */
        private static readonly RENDER_WIDTH: number = 1 / 100;
        /** The height of the SparkParticle as a viewport fraction */
	    private static readonly RENDER_HEIGHT: number = 1 / 100;
        /** The images of the SparkParticle */
        private images: [HTMLImageElement, ...HTMLImageElement[]];

        /**
         * Creates the SparkParticle
         * @param x The x coordinate
         * @param y The y coordinate
         * @param v The velocity of the particle
         * @param life The total life of the particle
         * @param sprites The sprites of the particle
         * @param zIdx The render layer of the particle
         */
        constructor(x: number, y: number, v: number, life: number, sprites: [HTMLImageElement, ...HTMLImageElement[]], zIdx: number){
                super(x, y, life, v, SparkParticle.RENDER_WIDTH, SparkParticle.RENDER_HEIGHT, zIdx);
                this.images = sprites;
                this._vx = v;
        }

        /** Get if the spark particle can ignite the campfire */
        public get canIgniteCampfire(): boolean{
                return true;
        }

        public override get image(): HTMLImageElement {
                return this.images[0];
        }

        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
                if (this.isExpired()){
                        this.deactivate();
                }
        }

        public override interact(o: object): void {
                console.error(`This particle does not interact with other objects`);
        }
}