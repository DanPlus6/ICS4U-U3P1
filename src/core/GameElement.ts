export abstract class GameElement {
        /** game element's unique identifier */
        private _id: string;

        /** get game element's unique identifier */
        get id(): string { return this._id; }

        constructor() {
                this._id = window.crypto.randomUUID();
        }
}
