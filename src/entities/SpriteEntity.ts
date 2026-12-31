import { RenEntity, type RenEntityProps } from "./RenEntity.ts";
import * as AssetLoader from '../graphics/AssetLoader.ts';

export interface SpriteEntityProps extends RenEntityProps {
        /** path to entity sprite asset */
        src: string;
}

/** a renderable entity with a provided sprite as its main rendering element */
export abstract class SpriteEntity extends RenEntity {
        private _img: HTMLImageElement;

        constructor(props: SpriteEntityProps) {
                super(props);

                this._img = AssetLoader.getAssetByPath(props.src);
        }
}
