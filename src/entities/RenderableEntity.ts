import { Entity } from "./Entity.js";
import type { Renderable } from "../graphics/Renderable.js";
import type { Sprite } from "../graphics/Sprite.js";
import { getTouchingPropertyName } from "typescript/unstable/ast";
import { CONFIG } from "../CONFIG.js";

/** 
 * RenderableEntity consttructor args
 */
export type RenderableEntityProps = {
        /* initial real-space x coordinate */
        x: number;
        /** initial real-space y coordinate */
        y: number;
        /** constant momvement speed (px/s) (scalar; positive int) */
        speed: number;
        /** movement direction (degrees) */
        theta: number;
        /** real-space to view layer x axis offset */
        xOffset?: number;
        /** real-space to view layer y axis offset */
        yOffset?: number;
        /** render height as fraction of real-space width */
        rWidth?: number;
        /** render width as fraction of real-space height */
        rHeight?: number;
        /** rendered element rotation angle in degrees (with absolute right as 0 deg, */
        rRotation?: number;
        /** sprite source path */
        src: string;
        /** rendering priority */
        zIndex?: number
};

/** Base class for renderable Entities */
export abstract class RenderableEntity extends Entity implements Renderable {
        /** view-layer x coordinate */
        protected _rx: number;
        /** view-layer y coordinate */
        protected _ry: number;
        /** real-space to view layer x coordinate offset */
        protected _rxo: number;
        /** real-space to view layer y coordinate offset */
        protected _ryo: number;

        /** view layer width */
        protected _rw: number;
        /** view layer height */
        protected _rh: number;

        /** view-layer/sprite rotation angle */
        protected _rt: number;

        /** render priority */
        protected _zIdx: number;

        /**
         * An Entity that is Renderable--possessing the properties of a Renderable game-element
         */
        constructor(a: RenderableEntityProps) {
                super(a.x, a.y, a.speed, a.theta);

                this._rxo = a.xOffset ?? 0;
                this._ryo = a.yOffset ?? 0;
                this._rx = this._x + this._rxo;
                this._ry = this._y + this._ryo;

                
                this._rw = a.rWidth ?? CONFIG.SPATIAL_CELL_WIDTH;
                this._rh = a.rHeight ?? CONFIG.SPATIAL_CELL_HEIGHT;
                this._rt = a.rRotation ?? 0;

                this._zIdx = a.zIndex ?? CONFIG.ENTITY_DEFAULT_Z_INDEX;
        }

        /** get the sprite's horizontal render-layer coordinate. */
        public get rx(): number { return this._rx; }

        /** get the sprite's vertical render-layer coordinate. */
        public get ry(): number { return this._ry; }

        /** get the sprite's render width as a viewport fraction. */
        public get rw(): number { return this._rw; }

        /** get the sprite's render height as a viewport fraction. */
        public get rh(): number { return this._rh; }

        /** get the sprite's render-layer rotation angle in radians. */
        public get rt(): number { return this._rt; }

        /** get the rendering priority of the object */
        public get zIdx(): number { return this._zIdx; }

        /** get the sprite representing the Entity's current appearance. */
        public abstract get sprite(): Sprite;

        /** sync view layer position with real-space position */
        protected vrSync(): void {
                this._rx = this._x + this._rxo;
                this._ry = this._y + this._ryo;
        }

        public override update(): void {
                this.vrSync();
        }

        /** dragging flag */
        protected _isDrag: boolean;

        /** Indicates whether the Entity is currently being dragged. */
        public get dragging(): boolean { return this._isDrag; }

        /** Updates the Entity's position while it is being dragged. */
        public drag(x: number, y: number): void {
                this._x = x;
                this._y = y;

                this._dstX = x;
                this._dstY = y;

                this._isDrag = true;
        }

        /** start dragging */
        public drag(): void { this._isDrag = true; }
        /** stop dragging */
        public release(): void { this._isDrag = false; }
}
