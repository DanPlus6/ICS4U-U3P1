import { RenderableEntity } from "./RenderableEntity.js";
import { removeEntity } from "../core/Registry.js";
import { RenderManager } from "../core/RenderManager.js";

export class EParticle extends RenderableEntity{
        public static readonly RENDER_WIDTH = 1/100;
        public static readonly RENDER_HEIGHT = 1/100;
        public static readonly NO_IMAGE: HTMLImageElement = new Image();

        constructor(x: number, y: number, life: number, speed: number, zIdx: number){
                super(x, y, life, speed, EParticle.RENDER_WIDTH, EParticle.RENDER_HEIGHT, zIdx);
                this._vy = speed;
        }
        /** Get if the Enchant Particle can Enchant Tools */
        public get canEnchant(): boolean{
                return true;
        }
        public override get image(): HTMLImageElement {
                return EParticle.NO_IMAGE;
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
                console.error(`This particle does not interact`);
        }
        /** Draw the particles as a plain rectangle (no image) */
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