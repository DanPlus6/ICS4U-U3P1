import { Entity } from "./Entity.js";
import type { Renderable } from "../graphics/Renderable.js";
import { RenderManager } from "../core/RenderManager.js";

/** Base class for Entities that can be rendered.*/
export abstract class RenderableEntity extends Entity implements Renderable {
        protected life: number;
        protected _rx: number;
        protected _ry: number;
        private _rxOffset: number;
        private _ryOffset: number;
        protected _rt: number;
        protected _rw: number;
        protected _rh: number;
        protected alpha: number = 1;
        protected _zIdx: number;

        /**
         * Creates a RenderableEntity.
         * @param x initial real-space x coordinate.
         * @param y initial real-space y coordinate.
         * @param life remaining lifetime in ticks (Infinity for entities that never expire.).
         * @param speed movement speed.
         * @param rw render width as a viewport fraction.
         * @param rh render height as a viewport fraction.
         * @param zIdx rendering priority.
         * @param rx initial view-layer x coordinate.
         * @param ry initial view-layer y coordinate.
         */
        constructor(x: number, y: number, life: number, speed: number, rw: number, rh: number, zIdx: number, rx: number = x, ry: number = y) {
                
                super(x, y, speed);
                this.life = life;
                this._rx = rx;
                this._ry = ry;
                this._rt = 0;

                this._rw = rw;
                this._rh = rh;
                this._zIdx = zIdx;

                this._rxOffset = rx - x;
                this._ryOffset = ry - y;
        }

        /** Gets the sprite's horizontal render-layer coordinate. */
        public get rx(): number { return this._rx; }
        
        /** Gets the sprite's vertical render-layer coordinate. */
        public get ry(): number { return this._ry; }
        
        /** Gets the sprite's render width as a viewport fraction. */
        public get rw(): number { return this._rw; }

        /** Gets the sprite's render height as a viewport fraction. */
        public get rh(): number { return this._rh; }

        /** Gets the sprite's render-layer rotation angle in radians. */
        public get rt(): number { return this._rt; }

        /** Gets the rendering priority of the object. */
        public get zIdx(): number { return this._zIdx; }

        /** Gets the rendering priority (name required by Renderable). */
        public get rzIdx(): number { return this._zIdx; }
        
	/** Gets the render color red value (0-255). Entities are drawn from images, so no tint. */
	public get rcR(): number { return 255; }

	/** Gets the render color green value (0-255). Entities are drawn from images, so no tint. */
	public get rcG(): number { return 255; }

	/** Gets the render color blue value (0-255). Entities are drawn from images, so no tint. */
	public get rcB(): number { return 255; }

	/** Gets the render alpha/opacity value (0.0-1.0). */
	public get rcA(): number { return this.alpha; }

        /** Gets whether the Entity should be rendered. */
        public get visibility(): boolean { return this.isActive; }

        /** Gets the particle's visual opacity. */
        public get opacity(): number { return this.alpha; }

        /** Gets the sprite representing the Entity's current appearance. */
        public abstract get image(): HTMLImageElement;

        /** Synchronizes the render position with the real-space position. */
        protected syncRenderPosition(): void {
                this._rx = this.worldX + this._rxOffset;
                this._ry = this.worldY + this._ryOffset;
        }

        /** Moves the Entity by its velocity and synchronizes its render position. */
        protected updateMotion(): void {
                const ox = this.worldX;
                const oy = this.worldY;

                this._x += this._vx;
                this._y += this._vy;
                this.syncRenderPosition();
                this.grid.move(ox, oy, this);
        }
        
        /** Updates real-space and render-space positions while dragging. */
        public override drag(x: number, y: number): void {
                const ox = this.worldX;
                const oy = this.worldY;
                
                super.drag(x, y);
                this.syncRenderPosition();
                this.grid.move(ox, oy, this);
        }

        /** Returns the remaining particle lifetime. */
        public getLife(): number { return this.life; }

        /** Checks whether the particle has expired. */
        public isExpired(): boolean { return this.life <= 0; }

        /** Decreases the remaining lifetime by one tick. */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }

        public render(ctx: CanvasRenderingContext2D): void {
                const img: HTMLImageElement = this.image;
		if (!this.visibility || !img.complete || img.naturalWidth === 0) return;

		const rm: RenderManager = RenderManager.inst();

		ctx.save();
		ctx.globalAlpha = Math.max(0, Math.min(1, this.alpha));
		ctx.drawImage(img, this._rx * rm.cvw, this._ry * rm.cvh, this._rw * rm.cvw, this._rh * rm.cvh);
		ctx.restore();
        };

        /** Whether this Entity's box touches another's. */
        public overlaps(other: Entity): boolean {
                if (!RenderableEntity.hasSize(other)) return false;

                return this.worldX < other.worldX + other.rw && other.worldX < this.worldX + this.rw && this.worldY < other.worldY + other.rh && other.worldY < this.worldY + this.rh;
        }

        /** Calls interact() for every active Entity that is touching this one. */
        protected interactWithNearby(): void {
                for (const n of this.grid.getNearby(this)) if (n != this && n.isActive && this.overlaps(n)) this.interact(n);
        }

        /** Whether an Entity has a size that can be overlapped. */
        private static hasSize(e: Entity): e is RenderableEntity {
                return "rw" in e && "rh" in e;
        }
}
