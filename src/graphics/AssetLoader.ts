/**
 * Maps each sprite-set name to how many sprites it has (>=1).
 * A single-sprite renderable has count 1; a progressive/multi-sprite one like Steak has count 9. 
 * The counts are defined in the sprite config file.
 */
export type SpriteManifest = Record<string, number>;

/**
 * Preloads and stores every sprite that any renderable element (Entity, Item, Sprite, UI...) will ever use.
 * Nothing may request loading lazily: game can only start once the Promise for loading all assets resolves.
 * 
 * FILENAME CONVENTION:
 * '<root>/<name>/<name>_<i>.<ext>' with 'i' being zero indexed.
 * e.g. 'assets/steak/steak_0.png' --> 'assets/steak/steak_8.png'
 */
export class AssetLoader {
        /** store singleton instance */
        private static _inst: AssetLoader;

        /** every sprite set by name; a single sprite is an array of length 1 */
        private sprites: Map<string, HTMLImageElement[]>;

        /** in-flight (or finished) load, so concurrent/repeated loadAll() calls share one load */
        private loading: Promise<boolean> | null;

        /** true only after every sprite in the manifest has loaded and decoded */
        private _ready: boolean;


        private constructor() {
                this.sprites = new Map<string, HTMLImageElement[]>();
                this.loading = null;
                this._ready = false;
        }

        /** Gets "THE" instance of the AssetLoader singleton. */
        public static inst(): AssetLoader {
                if (!AssetLoader._inst) AssetLoader._inst = new AssetLoader();
                return AssetLoader._inst;
        }

        /** Gets whether every sprite has finished loading. The game loop must not start before this is true.  */
        public get ready(): boolean { return this._ready }

        /**
         * Loads every sprite in the manifest and decodes it, so the first frame that draws it has no delay.
         * Calling this again while loading (or after loading) returns the same promise; nothing loads twice.
         * The game must only start when this resolves true.
         * @param manifest sprite-set names and their sprite counts.
         * @param onProgress called after each sprite finishes (for a loading page).
         * @param root folder containing one sub-folder per sprite set.
         * @param ext image file extension (no dot).
         * @returns resolves `true` when ALL sprites are ready, or `false` (after console.error-ing every problem) if any failed.
         */
        public loadAll(manifest: SpriteManifest, onProgress?: (loaded: number, total: number) => void, root: string = "assets/img", ext: string = "png"): Promise<boolean> {
                if (this.loading) return this.loading;

                this.loading = this.load(manifest, onProgress, root, ext).then(ok => {
                        if (!ok) this.loading = null; // allow a retry after any failure
                        return ok;
                });
                return this.loading;
        }

        /** Performs the actual load for loadAll(). */
        private async load(manifest: SpriteManifest, onProgress: ((loaded: number, total: number) => void) | undefined, root: string, ext: string): Promise<boolean> {
                const jobs: { name: string, i: number, src: string }[] = [];

                // validate the whole manifest first so every config mistake is reported at once
                let valid = true;
                for (const [name, count] of Object.entries(manifest)) {
                        if (!Number.isInteger(count) || count < 1) {
                                console.error(`AssetLoader.loadAll(): "${name}" needs a sprite count that is an integer >= 1 (got ${count}).`);
                                valid = false;
                                continue;
                        }

                        for (let i = 0; i < count; i++) jobs.push({ name, i, src: `${root}/${name}/${name}_${i}.${ext}` });
                }

                if (!valid) {
                        return false;
                }

                // allocate every set up front so each image lands at its own index regardless of finish order
                const staged = new Map<string, HTMLImageElement[]>();
                for (const [name, count] of Object.entries(manifest)) staged.set(name, new Array<HTMLImageElement>(count));

                let loaded = 0;
                const results = await Promise.allSettled(jobs.map(async (job) => {
                        const img: HTMLImageElement = new Image();
                        img.src = job.src;
                        await img.decode(); // resolves once loaded AND decoded; rejects if the file is missing/corrupt

                        staged.get(job.name)![job.i] = img;
                        onProgress?.(++loaded, jobs.length);
                }));

                const failed: string[] = jobs.filter((_, k) => results[k]!.status === "rejected").map(j => j.src);
                if (failed.length > 0) {
                        console.error(`AssetLoader.loadAll(): ${failed.length} sprite(s) failed to load:\n${failed.join("\n")}`);
                        this.loading = null; // allow a retry
                        return false;
                }

                this.sprites = staged;
                this._ready = true;
                return true;
        }

        /**
         * Gets a sprite set. A single-sprite set is an array of length 1.
         * @param name the sprite-setname from the manifest.
         * @returns the sprites in index order.
         */
        public get(name: string): HTMLImageElement[] {
                if (!this._ready) {
                        console.error(`AssetLoader.get("${name}"): assets are not loaded yet. Await loadAll() before starting the game.`);
                        return [new Image()];
                }

                const set: HTMLImageElement[] | undefined = this.sprites.get(name);

                if (!set) {
                        console.error(`AssetLoader.get(): unknown sprite set "${name}". Is it in the sprite manifest?`);
                        return [new Image()];
                }

                return set;
        }
}
