// class (could be singleton) for managing collision between objects
export class CollisionManager {
        /** store singleton instance */
        static #inst: CollisionManager;
        /** HTML5 canvas element */

        private constructor() {}

        /**
         * static method controlling access to the singleton
         */
        public static inst(): CollisionManager {
                if (!CollisionManager.#inst) {
                        CollisionManager.#inst = new CollisionManager();
                }
                return CollisionManager.#inst;
        }
}
