// =======================================
// stateless 2D trigonometric utlities (for cartesian system) that should be decoupled from game elements
// =======================================

/**
 * Convert angle in degrees to radians
 * @param deg input angle
 * @returns converted angle in radians
 */
export function radians(deg: number): number { return deg * (Math.PI / 180); }

/**
 * Convert angle in radians to degrees
 * @param rad input angle
 * @returns converted angle in degrees
 */
export function degrees(rad: number): number { return rad * (180 / Math.PI); }

/**
 * Gets vector's x,y components
 * @param mag vector magnitude
 * @param dir vector direction in radians
 * @returns x component, y component as an array
 */
export function vecComps(mag: number, dir: number): [number, number] { // why doesn't JS/TS have tuples or int 😡
        mag = Math.abs(mag);
        return [mag * Math.cos(dir), mag * Math.sin(dir)];
}

/**
 * Find angle from cartesian point A(x1,y1) to point B(x2,y2) in raidnas
 * @param x1 point A x coord
 * @param y1 point A y coord
 * @param x2 point B x coord
 * @param y2 point B y coord
 * @returns angle of point A to point B in radians
 */
export function dirToPoint(x1: number, y1: number, x2: number, y2: number): number {
        const dx: number = x1 - x2;
        const dy: number = y1 - y2;

        return Math.atan2(dy, dx);
}
