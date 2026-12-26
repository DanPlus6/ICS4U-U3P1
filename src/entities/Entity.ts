import type { Updateable } from "../core/Updateable";
import { GameElement } from '../core/GameElement';

export abstract class Entity extends GameElement implements Updateable {
        /** real space x coordinate */
        protected _x: number;
        /** real space y coordinate */
        protected _y: number;
        /** real space destination x coordinate */
        protected _dstX: number;
        /** real space destination y coordinate */
        protected _dstY: number;

        /** real space base movement speed; this should have no reason to change (it would be advisable to implement a speed multipler/modifier if a child needs variable movement speed) */
        protected _spd: number;
        /** real space movement direction (in **degrees**) */
        protected _th: number;
        /** real space *active* velocity x component; this changes based on direction the entity is facing and current destination */
        protected _vx: number;
        /** real space *active* velocity y component; this changes based on direction the entity is facing and current destination */
        protected _vy: number;

        // ================ Main ================
        /**
         * An `Entity` is a 'game element' that exists in the "real-space layer,"
         * able to interact with other (real-space) 'game elements'
         *
         * @param x starting x coordinate
         * @param y starting y coordinate
         * @param speed momvement speed (constant) (scalar; positive int)
         * @param theta movement direction (degrees)
         */
        constructor(x: number, y: number, speed: number, theta: number = 0) {
                super();
                this._x = x;
                this._y = y;
                this._dstX = x;
                this._dstY = y;

                this._spd = speed;
                this._th = theta;
                this._vx = 0;
                this._vy = 0;
        }

        abstract update(): void;
}
