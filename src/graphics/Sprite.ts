import { RenderableElement } from "./RenderableElement";

export class Sprite extends RenderableElement {
        /** image sprite */
        protected _img: HTMLImageElement;

        /**
         * a renderable game element represented by an image
         * @param src 
         * @param w 
         * @param h 
         */
        constructor(src: string, w: number = 0, h: number = 0) {
                this.img = (w > 0 && h > 0) ? new Image(w, h) : new Image();
                this.img.src = src;

                this.w = (w > 0) ? w : this.img.naturalWidth;
                this.h = (h > 0) ? h : this.img.naturalHeight;
        }

        public update(): void {
                
        }

        public render(ctx: CanvasRenderingContext2D): void {

        };
}
