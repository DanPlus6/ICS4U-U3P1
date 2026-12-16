import type { Renderable } from "./Renderable.ts";
import type { Sprite } from "./Sprite.ts";

export abstract class RenderableElement implements Renderable {
        /** render-layer x coordinate */
        protected _rx: number;
        /** render-layer y coordinate */
        protected _ry: number;
        
        /** render-layer x coordinate */
        protected _rw: number;
        /** render-layer x coordinate */
        protected _rh: number;
        /** render-layer rotational angle in **degrees** */
        protected _rt: number;
        
        /** render-layer color RGBA red value (0-255) */
        protected _rcR: number;
        /** render-layer color RGBA green value (0-255) */
        protected _rcG: number;
        /** render-layer color RGBA blue value (0-255) */
        protected _rcB: number;
        /** render-layer RGBA alpha/opacity value (0.0-1.0) */
        protected _rcA: number;
        
        /** render-layer "z coordinate" -- rendering priority (similar to CSS z-index) */
        protected _rzIdx: number;

        public get rx(): number { return this._rx; }
        public get ry(): number { return this._ry; }
        public get rw(): number { return this._rw; }
        public get rh(): number { return this._rh; }
        public get rt(): number { return this._rt; }
        public get rcR(): number { return this._rcR; }
        public get rcG(): number { return this._rcG; }
        public get rcB(): number { return this._rcB; }
        public get rcA(): number { return this._rcA; }
        public get rzIdx(): number { return this._rzIdx; }

        /**
         * a particle is a renderable game element existing only on the view-layer
         * @param x view-layer x coordinate
         * @param y view-layer y coordinate
         * @param w view-layer width
         * @param h view-layer height
         * @param r view-layer rotational angle
         * @param R render-layer color RGBA red value [0,255] (default 255)
         * @param G render-layer color RGBA green value [0,255] (default 255)
         * @param B render-layer color RGBA blue value [0,255] (default 255)
         * @param A render-layer RGBA alpha/opacity value [0.0,1.0] (default 1.0)
         * @param z rendering priority (default 5)
         */
        constructor(
                x: number, y: number, w: number, h: number, r: number = 0, 
                R: number = 255, G: number = 255, B: number = 255, A: number = 1,
                zIdx: number = 5
        ) {
                this._rx = x;
                this._ry = y;
                
                this._rw = w;
                this._rh = h;
                this._rt = r;
                
                this._rcR = R;
                this._rcG = G;
                this._rcB = B;
                this._rcA = A;

                this._rzIdx = zIdx;
        }

        public abstract update(): void;

        public abstract render(ctx: CanvasRenderingContext2D): void;
}
