// david finishes this

export class Vec2 {
        private _x: number;
        private _y: number;

        /**
         * Creates a 2D vector.
         * @param x the horizontal component
         * @param y the vertical component
         */
        constructor(x: number, y: number){
                this._x = x;
                this._y = y;
        }

        public get x(): number {
                return this._x;
        }

        public get y(): number {
                return this._y;
        }

        public set x(value: number){
                this._x = value;
        }

        public set y(value: number){
                this._y = value;
        }
}