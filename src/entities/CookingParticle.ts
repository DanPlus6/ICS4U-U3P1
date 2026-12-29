import { CONFIG } from "../CONFIG.js";
import { RenderableEntity } from "./RenderableEntity.js";
import { RenderManager } from "../core/RenderManager.js";
import { removeEntity } from "../core/Registry.js";

export type CookingArgs = {
	x: number;
	y: number;
	life: number;
	cookingStage: number;
	zIdx?: number;
};

/** Represents a visual-only particle emitted by cooking Food. */
export class CookingParticle extends RenderableEntity {
        private static readonly RENDER_WIDTH: number = 1 / 100;
        private static readonly RENDER_HEIGHT: number = 1 / 100;
        private static readonly NO_IMAGE: HTMLImageElement = new Image();

        private cookingStage: number;

        /** Creates a CookingParticle tinted by the Steak's cooking stage (0-8). */
        constructor({x, y, life, cookingStage, zIdx = 0}: CookingArgs){
                super(x, y, life, 0, CookingParticle.RENDER_WIDTH, CookingParticle.RENDER_HEIGHT, zIdx);

                if (cookingStage < 0 || cookingStage > 8){
                        console.error("Invalid CookingParticle stage.");
                        this.cookingStage = 0;
                }
                else{
                        this.cookingStage = cookingStage;
                }

                this._vx = (Math.random() - 0.5) * CONFIG.STEAM.SPREAD;
                this._vy = -CONFIG.STEAM.RISE_SPEED;
        }

	/** Required by RenderableEntity; particles have no image, so one blank is shared. */
	public override get image(): HTMLImageElement { return CookingParticle.NO_IMAGE; }

	// colour fades from pink (raw, stage 0) to brown (stage 8)
	public override get rcR(): number { return Math.round(255 - 115 * this.cookingStage / 8); }
	public override get rcG(): number { return Math.round(170 - 80 * this.cookingStage / 8); }
	public override get rcB(): number { return Math.round(180 - 120 * this.cookingStage / 8); }

        /** Updates the visual particle. */
        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
                this.alpha = Math.min(1, this.life / 10);
                if (this.isExpired()){
                        this.deactivate();
                        removeEntity(this);
                }
        }

	/** Visual-only: does not interact with other simulation objects. */
	public override interact(o: object): void {}

	/** Draws the particle as a plain rectangle (no image). */
	public override render(ctx: CanvasRenderingContext2D): void {
		if (!this.visibility || !this.isActive) return;

		const { cvw, cvh } = RenderManager.inst();

		ctx.save();
		ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
		ctx.fillStyle = `rgb(${this.rcR}, ${this.rcG}, ${this.rcB})`;
		ctx.fillRect(this.rx * cvw, this.ry * cvh, this.rw * cvw, this.rh * cvh);
		ctx.restore();
	}
}
