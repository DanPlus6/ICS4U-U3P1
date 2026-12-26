import type { Updateable } from "../core/Updateable";
import { GameElement } from '../core/GameElement';

export abstract class Entity extends GameElement implements Updateable {
        /** real space x coordinate */
        protected _x: number;
        /** real space y coordinate */
        protected _y: number;

        /**
         * An 'game element' that exists in the "real-space layer,"
         * able to interact with other (real-space) 'game elements'
         *
         * @param x starting x coordinate
         * @param y starting y coordinate
         */
        constructor(x: number, y: number) {
                super();
                this._x = x;
                this._y = y;
        }

        /** get real space x coordinate */
        public get x(): number { return this._x; }
        /** get real space y coordinate */
        public get y(): number { return this._y; }

        abstract update(): void;
}
