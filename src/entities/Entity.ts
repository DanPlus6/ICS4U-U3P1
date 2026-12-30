import { GameElement, type GameElementProps } from '../core/GameElement';
import type { Updateable } from "../core/Updateable";

export interface EntityProps extends GameElementProps {
        /** starting simulation x coordinate */
        x: number;
        /** starting simulation y coordinate */
        y: number;
};

export abstract class Entity extends GameElement implements Updateable {
        /** real space x coordinate */
        protected _x: number;
        /** real space y coordinate */
        protected _y: number;

        /**
         * An 'game element' that exists in the "simulation layer,"
         * able to interact with other (simulation) 'game elements'
         */
        constructor(props: EntityProps) {
                super();
                this._x = props.x;
                this._y = props.y;
        }

        /** get real space x coordinate */
        public get x(): number { return this._x; }
        /** get real space y coordinate */
        public get y(): number { return this._y; }

        abstract update(): void;
}
