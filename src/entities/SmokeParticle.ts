import { RenderableEntity } from "./RenderableEntity.js";

type SmokeImages = [HTMLImageElement, ...HTMLImageElement[]];

export class SmokeParticle extends RenderableEntity {
        private static readonly STATIONARY_LIFE: number = 60;
        private static readonly MOVING_ALPHA: number = 0.4;
        private static readonly STATIONARY_ALPHA: number = 0.8;
	private static readonly RENDER_WIDTH: number = 1 / 100;
	private static readonly RENDER_HEIGHT: number = 1 / 100;
        private static readonly FADE_TICKS: number = 20;
        private static readonly GROWTH: number = 0.0002;
        private static readonly SLOWDOWN: number = 0.98;

	private images: SmokeImages;
        private stationary: boolean;

        /**
         * Create a SmokeParticle.
         * @param x initial horizontal world position.
         * @param y initial vertical world position.
         * @param vx initial horizontal velocity.
         * @param vy initial vertical velocity.
         * @param life remaining lifetime in simulation ticks.
         * @param sprites available Smoke sprites.
         * @param zIdx rendering priority.
         */
        constructor(x: number, y: number, vx: number, vy: number, life: number, images: SmokeImages, zIdx: number = 0){
                super(x,y, life, 0, SmokeParticle.RENDER_WIDTH, SmokeParticle.RENDER_HEIGHT, zIdx);

                this._vx = vx;
                this._vy = vy;

                this.images = images;
                this.stationary = false;
                this.alpha = SmokeParticle.MOVING_ALPHA;
        }

        /** Updates Smoke movement and remaining lifetime. */
        public override update(): void {
		// Each entity checks its own neighbours (SpatialGrid) and handles the interaction itself.
		this.interactWithNearby();

                if(!this.stationary){
                        this.drift();
                        this._vy *= SmokeParticle.SLOWDOWN;
                        this.grow();
                        const nx = this.worldX + this._vx;
                        if (this.worldY + this._vy < 0 || nx < 0 || nx > 1) {
                                this.deactivate();
                                return;
                        }
                        this.updateMotion();
                }

                this.decreaseLife();
                this.fade();
                if (this.isExpired()) this.deactivate();
        }

        /**
         * Handles interactions with other simulation objects.
         * @param o the object Smoke interacts with.
         */
        public override interact(o: object): void {
                if (this.stationary) return;
                if ("blocksSmoke" in o && o.blocksSmoke == true) this.stopAt(this._x, this._y);
        }

        /** Indicates whether this particle can cook Food. */
        public get canCookFood(): boolean { return true; }

        /** Indicates whether this particle has stopped moving. */
        public get isStationary(): boolean { return this.stationary; }

	/** Gets the image used to render this particle. */
	public override get image(): HTMLImageElement { return this.images[0]; }

        /**
         * Stops Smoke at the specified world position.
         * @param x horizontal stopping position.
         * @param y vertical stopping position.
         */
        public stopAt(x: number, y: number): void {
                if (this.stationary) return;

		this._x = x;
		this._y = y;
		this._vx = 0;
		this._vy = 0;

                this.syncRenderPosition();

                this.stationary = true;
                this.alpha = SmokeParticle.STATIONARY_ALPHA;
                this.life = SmokeParticle.STATIONARY_LIFE;
        }

        /** Nudges sideways speed by a small random amount so Smoke wobbles as it rises. */
        private drift(): void {
                this._vx += (Math.random() - 0.5) * 0.0005;
        }

        /** Makes Smoke spread out as it rises, keeping it centred. */
        private grow(): void {
                const ox = this.worldX;
                this._rw += SmokeParticle.GROWTH;
                this._rh += SmokeParticle.GROWTH;
                this._x -= SmokeParticle.GROWTH / 2;
                this.grid.move(ox, this.worldY, this);
        }

        /** Fades Smoke out over its final ticks. */
        private fade(): void {
                const base = this.stationary ? SmokeParticle.STATIONARY_ALPHA : SmokeParticle.MOVING_ALPHA;
                this.alpha = base * Math.min(1, this.life / SmokeParticle.FADE_TICKS);
        }
}