import { CONFIG } from "../CONFIG.js";
import { RenderableEntity } from "./RenderableEntity.js";

type CookingParticleImages = [HTMLImageElement, ...HTMLImageElement[]];

/** Represents a visual-only particle emitted by cooking Food. */
export class CookingParticle extends RenderableEntity {
        private static readonly RENDER_WIDTH: number = 1 / 100;
        private static readonly RENDER_HEIGHT: number = 1 / 100;

        private images: CookingParticleImages;
        private cookingStage: number;

        /**
         * Creates a CookingParticle.
         * @param x initial view-layer x coordinate.
         * @param y initial view-layer y coordinate.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available cooking particle sprites.
         * @param cookingStage Steak's cooking stage when emitted.
         */
        constructor(x: number, y: number, life: number, images: CookingParticleImages, cookingStage: number, zIdx: number = 0){
                super(x, y, life, 0, CookingParticle.RENDER_WIDTH, CookingParticle.RENDER_HEIGHT, zIdx);

                this.images = images;

                if (cookingStage < 0 || cookingStage >= this.images.length){
                        console.error("Invalid CookingParticle stage.");
                        this.cookingStage = 0;
                }
                else{
                        this.cookingStage = cookingStage;
                }

                this._vx = (Math.random() - 0.5) * CONFIG.STEAM.SPREAD;
                this._vy = -CONFIG.STEAM.RISE_SPEED;
        }

        /** Updates the visual particle. */
        public override update(): void {
                this.updateMotion();
                this.decreaseLife();
                this.alpha = Math.min(1, this.life / 10);
                if (this.isExpired()) this.deactivate();
        }

	/** Visual-only: does not interact with other simulation objects. */
	public override interact(o: object): void {}

	/** Gets the image for the cooking stage this particle was emitted at. */
	public override get image(): HTMLImageElement {
		return this.images[this.cookingStage] ?? this.images[0];
	}
}
