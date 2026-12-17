import type { SpatialGrid } from "../core/SpatialGrid.js";
import type { Updateable } from "../core/Updateable.js";

export abstract class Entity implements Updateable {
        protected _x: number;
        protected _y: number;
        protected _dstX: number;
        protected _dstY: number;
        protected _spd: number;
        protected _th: number;
        protected _vx: number;
        protected _vy: number;
        protected _isDrag: boolean;
        protected active: boolean;
        protected input: InputManager;
        protected grid: SpatialGrid;
        protected particleMgr: ParticleManager;

        // ================ Main ================
        /**
         * An `Entity` is a 'game element' that exists in the "real-space layer,"
         * able to interact with other 'game elements'
         *
         * @param x starting x coordinate
         * @param y starting y coordinate
         * @param speed speed (constant) (scalar; positive int)
         */
        constructor(x: number, y: number, speed: number) {
                this._x = x; this._dstX = x;
                this._y = y; this._dstY = y;

                this._spd = speed;
                this._th = 0;

                this._vx = 0;
                this._vy = 0;

                this._isDrag = false;
                this.active = true;
        }

        public abstract update(): void;
        public abstract interact(o: object): void;

        /** Gets the current horizontal world coordinate. */
        public get worldX(): number { return this._x; }

        /** Gets the current vertical world coordinate. */
        public get worldY(): number { return this._y; }

        /** Indicates whether the Entity is currently being dragged. */
        public get dragging(): boolean { return this._isDrag; }

        /** Indicates whether the Entity is currently active. */
        public get isActive(): boolean { return this.active; }

        /** Updates the Entity's position while it is being dragged. */
        public drag(x: number, y: number): void{
                this._x = x;
                this._y = y;

                this._dstX = x;
                this._dstY = y;

                this._isDrag = true;
        }

        /** Ends the Entity's dragging state. */
        public drop(): void { this._isDrag = false; }

        /** Deactivates the Entity and ends its dragging state. */
        public deactivate(): void {
                this.active = false;
                this._isDrag = false;
        }
}
