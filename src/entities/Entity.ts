import type { Updateable } from "../core/Updateable";
import { getMouseX, getMouseY } from '../control/InputManager';

export abstract class Entity implements Updateable {
        // ================ Main ================
        /**
         * An `Entity` is a 'game element' that exists in the "real-space layer,"
         * able to interact with other 'game elements'
         *
         * @param x starting x coordinate
         * @param y starting y coordinate
         * @param speed speed (constant) (scalar; positive int)
         */
        constructor(x: number, y: number, speed: number) {
                this._x = x; this._dstX = x;
                this._y = y; this._dstY = y;

                this._spd = speed;
                this._th = 0;

                this._vx = 0;
                this._vy = 0;

                this._isDrag = false;
        }

        /**
         * @Override can and should be **overriden** by children  
         * Entrypoint method called each game tick by `GameLoop` to update the entity
         */
        public update(): void {
                this.move();
                this.drag();
        }


        // ================ Position ================
        /** real-space x coordinate */
        protected _x: number;
        /** real-space y coordinate */
        protected _y: number;

        /** get entity real-space x coordinate */
        public get x(): number { return this._x; }
        /** get entity real-space y coordinate */
        public get y(): number { return this._y; }
        
        
        // ================ Movement ================
        /** real-space movement speed */
        protected _spd: number;
        /** theta; real-space movement direction (**radians**) */
        protected _th: number;

        /** effective horizontal real-space velocity */
        protected _vx: number;
        /** effective vertical real-space velocity */
        protected _vy: number;
        /** real-space destination x coordinate */
        protected _dstX: number;
        /** real-space destination y coordinate */
        protected _dstY: number;

        /** set real-space destination location to move to */
        public setDst(x: number, y: number): void {
                this._dstX = x;
                this._dstY = y;

                const dX: number = this._x - this._dstX;
                const dY: number = this._y - this._dstY;

                this._th = Math.atan2(dY, dX);
                this._vx = this._spd * Math.cos(this._th);
                this._vy = this._spd * Math.sin(this._th);
        }

        /** Move the Entity per tick based on effective velocity */
        protected move(): void {
                this._x += this._vx;
                this._y += this._vy;

                if (this._x >= this._dstX && this._y >= this._dstY) {
                        this._vx = 0;
                        this._vy = 0;
                }
        }


        // ================ Dragging ================
        /** whether entity is currently being dragged */
        protected _isDrag: boolean;

        /** Starts the Entity's dragging state */
        public startDrag(): void { this._isDrag = true }

        /** Ends the Entity's dragging state */
        public stopDrag(): void { this._isDrag = false; }

        /** Updates the Entity's position while it is being dragged */
        protected drag(): void {
                if (this._isDrag) {
                        this._x = getMouseX();
                        this._y = getMouseY();
                }
        }
}
