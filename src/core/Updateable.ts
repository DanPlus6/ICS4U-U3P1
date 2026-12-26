/** type for any object that is updateable *(per tick)* */
export interface Updateable {
        /** entrypoint method for GameLoop to update the state of a the game element */
        update(): void;

        /** get unique game element ID */
        get id(): string;
}
