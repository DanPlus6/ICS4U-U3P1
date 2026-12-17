import type { Renderable } from "./Renderable.ts";

export abstract class RenderableElement implements Renderable {
        /** view-layer x coordinate */
        protected _rx: number;
        /** view-layer y coordinate */
        protected _ry: number;
        
        /** view-layer x coordinate */
        protected _rw: number;
        /** view-layer x coordinate */
        protected _rh: number;
        /** view-layer rotational angle in **degrees** */
        protected _rt: number;
        
        /** view-layer color RGBA red value (0-255) */
        protected _rcR: number;
        /** view-layer color RGBA green value (0-255) */
        protected _rcG: number;
        /** view-layer color RGBA blue value (0-255) */
        protected _rcB: number;
        /** view-layer RGBA alpha/opacity value (0.0-1.0) */
        protected _rcA: number;
        
        /** view-layer "z coordinate" -- rendering priority (similar to CSS z-index) */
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
         * a low-level renderable game element existing only on the view-layer  
         * @param x view-layer x coordinate
         * @param y view-layer y coordinate
         * @param w view-layer width
         * @param h view-layer height
         * @param r view-layer rotational angle
         * @param R view-layer color RGBA red value [0,255] (default 255)
         * @param G view-layer color RGBA green value [0,255] (default 255)
         * @param B view-layer color RGBA blue value [0,255] (default 255)
         * @param A view-layer RGBA alpha/opacity value [0.0,1.0] (default 1.0)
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

        public abstract render(ctx: CanvasRenderingContext2D): void;
}
