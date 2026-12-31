import { RenderableEntity, type RenderableEntityProps } from "./RenderableEntity";
import * as AssetLoader from '../graphics/AssetLoader.ts';

export interface SpriteEntityProps extends RenderableEntityProps {
        /** path to entity sprite asset */
        src: string;
}

/** a renderable entity with a provided sprite asset as its main rendering element */
export abstract class SpriteEntity extends RenderableEntity {
        private _img: HTMLImageElement;

        constructor(props: SpriteEntityProps) {
                super(props);

                this._img = AssetLoader.getAssetByPath(props.src);
        }
}
