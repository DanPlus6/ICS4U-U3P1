export abstract class Entity {
    /** real-space x coordinate */
    protected _x: number;
    /** real-space y coordinate */
    protected _y: number;

    /** real-space movement speed */
    protected _spd: number;
    /** movement direction in **radians** */
    protected theta: number;

    /** effective horizontal real-space velocity */
    protected _vx: number;
    /** effective vertical real-space velocity */
    protected _vy: number;

    /** real-space destination x coordinate */
    protected _dstX: number;
    /** real-space destination y coordinate */
    protected _dstY: number;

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
        this.theta = 0;

        this._vx = 0;
        this._vy = 0;
    }

    /** set real-space destination location to move to */
    public setDst(x: number, y: number): void {
        this._dstX = x;
        this._dstY = y;

        const dX: number = this._x - this._dstX;
        const dY: number = this._y - this._dstY;

        this.theta = Math.atan2(dY, dX);
        this._vx = this._spd * Math.cos(this.theta);
        this._vy = this._spd * Math.sin(this.theta);
    }

    /**
     * Entrypoint method called each game tick by `GameLoop` to update the entity
     *
     * Example: movable entity's location updates each tick based on its velocity
     *
     * This can and should usually be overridden by child classes
     */
    public update(): void {
        this._x += this._vx;
        this._y += this._vy;

        if (this._x >= this._dstX && this._y >= this._dstY) {
            this._vx = 0;
            this._vy = 0;
        }
    }
}
