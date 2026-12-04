// maps input to control actions
import { InputManager } from "./InputManager.ts";

const bindings = {
        'mvU': ['ArrowUp', 'W', 'w'],
        'mvD': ['ArrowDown', 'S', 's'],
        'mvL': ['ArrowLeft', 'A', 'a'],
        'mvR': ['ArrowRight', 'D', 'd'],
        'click': ['mousedown']
} as const;

export type CtrlAction = keyof typeof bindings;

/**
 * Check if a requested player action is active
 * @param act player action to query for
 * @returns `true` if a valid key for requested action is pressed
 */
export function isActive(act: CtrlAction): boolean {
        return bindings[act].some((k: string) => InputManager.inst().isDown(k));
}
