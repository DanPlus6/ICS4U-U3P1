import { RenderableElement } from "./RenderableElement";

export class Sprite extends RenderableElement {
        /** image sprite */
        protected _img: HTMLImageElement;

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
         * @param src path to sprite image file
         * @param zIdx rendering priority (default 5)
         */
        constructor(
                x: number, y: number, w: number, h: number, r: number = 0, 
                R: number = 255, G: number = 255, B: number = 255, A: number = 1,
                src: string, zIdx: number = 5
        ) {
                super(x,y,w,h,R,R,G,B,A,zIdx);
                this._img = (w > 0 && h > 0) ? new Image(w, h) : new Image();
                this._img.src = src;

                this._rw = (w??0 > 0) ? w : this._img.naturalWidth;
                this._rh = (h??0 > 0) ? h : this._img.naturalHeight;
        }

        /**
         * Draws the sprite at the specified screen coordinates
         * @param ctx - Canvas rendering context
         */
        public render(ctx: CanvasRenderingContext2D): void {
                if (!this._img.complete || this._rw <= 0 || this._rh <= 0) return;

                ctx.save();
                ctx.globalAlpha = Math.max(0, Math.min(1, this._rcA));
                ctx.drawImage(this._img, this._rx, this._ry, this._rw, this._rh);
                ctx.restore();
        };
}
