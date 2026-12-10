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
}
