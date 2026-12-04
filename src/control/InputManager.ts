import { Canvas } from "../core/Canvas.ts";

/** class for managing user/player inputs */
export class InputManager {
        /**
         * static method controlling access to singleton InputManager
         */
        public inst(): InputManager {
                if (!InputManager._inst) {
                        InputManager._inst = new InputManager();
                }
                return InputManager._inst;
        }

        /**
         * check if a user input is currently active
         * @param key querying input
         * @returns whether queried input is currently
         */
        public isDown(key: string) {
                // check truthfulness -- prevent non-existence/not-pressed-before cases
                return !!this.keys.get(key);
        }

        private _inst: InputManager;
        private keys: Record<string, boolean>;

        /** class for managing user/player inputs */
        private constructor() {
                /** map to store status of keys */
                this.keys = {};
        }

        /** clear keys on window unfocus */
        private wUfc = () => this.keys.clear();
        /** track keys when pressed */
        private kD = (e: KeyboardEvent) => this.keys[e.key] = true;
        /** track keys when released */
        private kUp = (e: KeyboardEvent) => this.keys[e.key] = false;
        /** track when mouse pressed */
        private mD = () => this.keys['mousedown'] = true;
        /** track when mouse released */
        private mU = () => this.keys['mouseup'] = false;

        /** start listening for keyboard & mouse events */
        private start() {
                window.addEventListener('blur',this.wUfc);
                window.addEventListener('keydown', this.kD);
                window.addEventListener('keyup', this.kUp);
                Canvas.inst().cv.addEventListener('mousedown', this.mD);
                Canvas.inst().cv.addEventListener('mouseup', this.mU);
        }

        /** stop listening for keyboard & mouse events */
        private stop() {
                window.addEventListener('blur',this.wUfc);
                window.removeEventListener('keydown', this.kD);
                window.removeEventListener('keyup', this.kUp);
                Canvas.inst().cv.removeEventListener('mousedown', this.mD);
                Canvas.inst().cv.addEventListener('mouseup', this.mU);
        }
}
