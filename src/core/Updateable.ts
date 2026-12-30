/** type for any object that is updateable *(per tick)* */
export interface Updateable {
        /** entrypoint method for game loop to update the state of game element */
        update(): void;

        /** get unique game element ID */
        get id(): string;
}
