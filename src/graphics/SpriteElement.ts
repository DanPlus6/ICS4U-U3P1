import { RenElement, type RenElemProps } from "./RenElement";

export interface SpriteProps extends RenElemProps {
        /** path to sprite asset */
        src: string;
}

export type Sprite = HTMLImageElement | SVGImageElement | ImageBitmap |
        HTMLCanvasElement | OffscreenCanvas | HTMLVideoElement | VideoFrame;

/** a renderable element that's mainly represented by a sprite */
export class SpriteElement extends RenElement {
        /** image sprite */
        protected _img: Sprite;

        constructor(props: SpriteProps) {
                super(props);

                props.rw ??= 0;
                props.rh ??= 0;

                // TODO: use asset loader
                this._img = (props.rw && props.rh) ? new Image(props.rw, props.rh) : new Image();
                this._img.src = props.src;

                this._rw = props.rw ? props.rw : this._img.naturalWidth;
                this._rh = props.rh ? props.rh : this._img.naturalHeight;
        }

        /**
         * Draws the sprite at the specified screen coordinates
         * @param ctx - Canvas rendering context
         */
        public render(ctx: CanvasRenderingContext2D): void {
                // TODO: use asset loader
                if (!this._img.complete || this._rw <= 0 || this._rh <= 0) return;

                ctx.save();
                ctx.globalAlpha = Math.max(0, Math.min(1, this._rcA));
                ctx.drawImage(this._img, this._rx, this._ry, this._rw, this._rh);
                ctx.restore();
        };
}
