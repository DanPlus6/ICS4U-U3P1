export class Sprite {
        /** aggregate image element */
        private img: HTMLImageElement;
        /** image width */
        w: number;
        /** image height */
        h: number;

        constructor(src: string, w: number = 0, h: number = 0) {
                this.img = (w > 0 && h > 0) ? new Image(w, h) : new Image();
                this.img.src = src;

                this.w = (w > 0) ? w : this.img.naturalWidth;
                this.h = (h > 0) ? h : this.img.naturalHeight;
        }

        /**
         * Draws the sprite at the specified screen coordinates.
         * @param ctx - Canvas rendering context
         * @param x - Horizontal screen position
         * @param y - Vertical screen position
         * @param width the desired drawing width.
         * @param height the desires drawing height.
         */
        public draw(ctx: CanvasRenderingContext2D, x: number, y: number, width?: number, height?: number, alpha: number = 1): void {
                const drawW: number = width != undefined && width > 0 ? width : (this.w > 0 ? this.w : this.img.naturalWidth);
                const drawH: number = height != undefined && height > 0 ? height : (this.h > 0 ? this.h : this.img.naturalHeight);

                if (!this.img.complete || drawW <= 0 || drawH <= 0) return;

                ctx.save();
                ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
                ctx.drawImage(this.img, x, y, drawW, drawH);
                ctx.restore();
        }
}
