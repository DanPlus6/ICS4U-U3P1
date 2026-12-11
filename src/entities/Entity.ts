import { Point } from "../geometry/Point";

export class Entity {
    private _x: number;
    private _y: number;
    private _y: number;
    private _vx: number;
    private _vy: number;
    private theta: number;

    constructor(x: number, y: number) {
        this._pos = new Point(x,y);
    }

    render(ctx: CanvasRenderingContext2D): void {
        // TODO: implement rendering
    }

    public move(x: number, y: number): void {
        const distX: number = x - this.x;
        const distY: number = y - this.y;

        this.theta = Math.atan2(distY, distX);

        while (this.x != x && this.y != y) {
            this.x += this.speed * Math.cos(this.theta);
            this.y += this.speed * Math.sin(this.theta);

            if (this.x >= x && this.y >= y) {
                this.x = x;
                this.y = y;
                break;
            }
        }
    }
}
