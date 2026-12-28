/**
 * Floor divides two integers
 * @param a dividend
 * @param b divisor
 * @returns floored quotient
 */
export function intFloorDivide(a: number, b: number): number {
        if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b))
                return a / b;
        return (a + b - 1) / b;
}
