import { Vec2 } from "../utils/Vec2.js"

export class Kinematic2D {
        private position: Vec2;
        private velocity: Vec2;
        private angle: number;

        /**
         * Creates a 2D kinematic component.
         * @param position the initial world position
         * @param velocity the initial velocity
         */
        constructor(position: Vec2, velocity: Vec2){
                this.position = new Vec2 (position.x, position.y);
                this.velocity = new Vec2 (velocity.x, velocity.y);

                this.angle = Math.atan2(velocity.y, velocity.x);
        }

        /**
         * Advances the position according to the current velocity.
         */
        public update(): void {
                this.position.x += this.velocity.x;
                this.position.y += this.velocity.y;
        }

        /**
         * Returns a copy of the current position.
         */
        public getPosition(): Vec2 {
                return new Vec2(this.position.x, this.position.y);
        }

        /**
         * Returns a copy of the current velocity.
         */
        public getVelocity(): Vec2 {
                return new Vec2(this.velocity.x, this.velocity.y);
        }

        /**
         * Returns the current movement angle in radians.
         */
        public getAngle(): number {
                return this.angle;
        }

        /**
         * Changes the current position.
         */
        public setPosition(position: Vec2): void {
                this.position = new Vec2(position.x, position.y);
        }

        /**
         * Changes velocity and recalculates the movement angle.
         */
        public setVelocity(velocity: Vec2): void {
                this.velocity = new Vec2(velocity.x, velocity.y);
                this.angle = Math.atan2(velocity.y, velocity.x);
        }
}