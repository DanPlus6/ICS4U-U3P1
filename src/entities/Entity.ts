import { GameElement } from '../core/GameElement.ts';
import type { Updateable } from '../core/Updateable.ts';
import { SIM_CONFIG } from './SIM_CONFIG.ts';

/** Properties for constructing Entity */
export interface EntityProps {
        /** initial simulation x coordinate */
        x: number;
        /** initial simulation y coordinate */
        y: number;

        /** simulation width */
        w?: number;
        /** simulation height */
        h?: number;
        /** simulation world entity rotation in degrees */
        rot?: number;
};

/**
 * A 'game element' that exists in the "simulation",
 * able to interact with other 'game elements'
 */
export abstract class Entity extends GameElement implements Updateable {
        /** simulation x coordinate */
        protected _x: number;
        /** simulation y coordinate */
        protected _y: number;

        /** simulation width */
        protected _w: number;
        /** simulation height */
        protected _h: number;

        /** simulation x coordinate */
        public get x(): number { return this._x; }
        /** simulation y coordinate */
        public get y(): number { return this._y; }

        /** simulation width */
        public get w(): number { return this._w; }
        /** simulation height */
        public get h(): number { return this._h; }

        constructor(props: EntityProps) {
                super();

                this._x = props.x;
                this._y = props.y;

                this._w = props.w ?? SIM_CONFIG.SPATIAL_CELL_WIDTH;
                this._h = props.h ?? SIM_CONFIG.SPATIAL_CELL_HEIGHT;
        }

        /** per tick entrypoint method for updating game element */
        abstract update(): void;
}
