import type { Renderable } from "../graphics/Renderable.js";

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
        protected assets: AssetLoader;

        /**
         * Creates a RenderableEntity.
         * @param x initial real-space x coordinate.
         * @param y initial real-space y coordinate.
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

        /** Gets whether the Entity should be rendered. */
        public get visibility(): boolean { return true; }

        /** Gets the particle's visual opacity. */
        public get opacity(): number { return this.alpha; }

        /** Gets the sprite representing the Entity's current appearance. */
        public abstract get image(): HTMLImageElement;

        /** Synchronizes the render position with the real-space position. */
        protected syncRenderPosition(): void {
                this._rx = this.worldX + this._rxOffset;
                this._ry = this.worldY + this._ryOffset;
        }

        /** Updates particle motion and synchronizes its render position. */
        protected updateMotion(): void {
                this.motion.update();
                this.syncRenderPosition();
        }
        
        /** Updates real-space and render-space positions while dragging. */
        public override drag(x: number, y: number): void {
                super.drag(x, y);
                this.syncRenderPosition();
        }

        /** Returns the remaining particle lifetime. */
        public getLife(): number { return this.life; }

        /** Checks whether the particle has expired. */
        public isExpired(): boolean { return this.life <= 0; }

        /** Decreases the remaining lifetime by one tick. */
        protected decreaseLife(): void {
                if (this.life > 0) this.life--;
        }

        public render(ctx: CanvasRenderingContext2D): void {};
}
