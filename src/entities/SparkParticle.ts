import { removeEntity } from "../core/Registry.js";
import { RenderManager } from "../core/RenderManager.js";
import { RenderableEntity } from "./RenderableEntity.js";

/** Class for the particles that come out of the FlintAndSteel */
export class SparkParticle extends RenderableEntity{
        /** The width of the SparkParticle as a viewport fraction */
        private static readonly RENDER_WIDTH: number = 1 / 100;
        /** The height of the SparkParticle as a viewport fraction */
        private static readonly RENDER_HEIGHT: number = 1 / 100;
        /** The images of the SparkParticle */
        private static readonly NO_IMAGE: HTMLImageElement = new Image();

        /**
         * Creates the SparkParticle
         * @param x The x coordinate
         * @param y The y coordinate
         * @param v The velocity of the particle
         * @param life The total life of the particle
         * @param sprites The sprites of the particle
         * @param zIdx The render layer of the particle
         */
        constructor(x: number, y: number, v: number, life: number, zIdx: number){
                super(x, y, life, v, SparkParticle.RENDER_WIDTH, SparkParticle.RENDER_HEIGHT, zIdx);
                this._vx = v;
        }

        /** Get if the spark particle can ignite the campfire */
        public get canIgniteCampfire(): boolean{
                return true;
        }

        public override get image(): HTMLImageElement {
                return SparkParticle.NO_IMAGE;
        }

        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
                //if the particle's health reaches 0
                if (this.isExpired()){
                        this.deactivate();
                        removeEntity(this);
                }
        }

        public override interact(o: object): void {
                console.error(`This particle does not interact with other objects`);
        }
        /** Draw the particle as a plain rectangle (no image) */
        public override render(ctx: CanvasRenderingContext2D): void {
                // If the particle is no longer active or not visible
                if (!this.isActive || !this.visibility){
                        return;
                }
                const { cvh, cvw } = RenderManager.inst();
                ctx.save();
                ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
                ctx.fillStyle = `rgb(${this.rcR}, ${this.rcG}, ${this.rcB})`;
                ctx.fillRect(this.rx*cvw, this.ry*cvh, this.rw*cvw, this.rh*cvh);
                ctx.restore();
        }
}