export class Kinematic2D {
        private x: number;
        private y: number;
        private vx: number;
        private vy: number;
        private angle: number;

        /**
         * Creates a 2D kinematic component.
         * @param x initial horizontal world position.
         * @param y initial vertical world position.
         * @param vx initial horizontal velocity.
         * @param vy initial vertical velocity.
         */
        constructor(x: number, y: number, vx: number, vy: number){
                this.x = x;
                this.y = y;
                this.vx = vx;
                this.vy = vy;

                this.angle = Math.atan2(vy, vx);
        }

        /**
         * Advances the position according to the current velocity.
         */
        public update(): void {
                this.x += this.vx;
                this.y += this.vy;
        }

        public getX(): number {
                return this.x;
        }

        public getY(): number {
                return this.y;
        }

        public getVelocityX(): number {
                return this.vx;
        }

        public getVelocityY(): number {
                return this.vy;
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
        public setPosition(x: number, y: number): void {
                this.x = x;
                this.y = y;

        }

        /**
         * Changes velocity and recalculates the movement angle.
         */
        public setVelocity(vx: number, vy: number): void {
                this.vx = vx;
                this.vy = vy;
                this.angle = Math.atan2(vy, vx);
        }
}