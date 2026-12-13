export abstract class Entity {
    protected _x: number;
    protected _y: number;

    protected _spd: number;
    protected theta: number;

    protected _vx: number;
    protected _vy: number;

    protected _dsX: number;
    protected _dsY: number;

    /**
     * An `Entity` is a `GameElement` that exists in the "real-space layer,"
     * able to interact with other `GameElement`s
     * @param x
     * @param y
     * @param spd
     */
    constructor(x: number, y: number, spd: number) {
        this._x = x; this._dsX = x;
        this._y = y; this._dsY = y;

        this._spd = spd;
        this.theta = 0;

        this._vx = 0;
        this._vy = 0;
    }

    /** set real-space destination location for the Entity to move to */
    public setDs(x: number, y: number): void {
        this._dsX = x;
        this._dsY = y;
    }

    /**
     * Entrypoint method for the Entity that is called each game tick/update
     * For example, a movable entity's location may have to move each tick
     * based on its velocity
     *
     * This CAN and SHOULD be overridden by child classes
     */
    public update(): void {
        if (this._x == this._dsX && this._y == this._dsY) return;

        const distX: number = this._x - this._dsX;
        const distY: number = this._y - this._dsY;

        this.theta = Math.atan2(distY, distX);

        this._x += this._vx;
        this._y += this._vy;

        if (this._x >= this._dsX && this._y >= this._dsY) {
            this._x = this._dsX;
            this._y = this._dsY;
        }
    }
}
