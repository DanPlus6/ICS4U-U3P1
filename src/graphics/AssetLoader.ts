// =====================================================================
// Loads every asset (at game start), so game is not bottlenecked by assets loadtime while playing;
// this should only be ran ONCE at game setup/startup stage
// TODO: implement caching? sure when we have time
//
// Refer to FILE_CONVETIONS.md for more info
// Since assets are organized (unstrictly, meaning some low level parents are skipped) based on
// inheritance, every class is expected to provide a path base for its children.
// Dev should run helper script during build time to dynamically add assets paths
// to a list; these will be loaded before game start.
// =====================================================================


/** lock for whether current loading to prevent repeated attempts */
let lock: boolean | null;

/** assets by path */
let assets: Map<string, HTMLElement>;

/** whether asset loader already initialized (does NOT imply all assets finished loading) */
export let inst = false;
/** initialize the AssetLoader */
function init() {
        assets = new Map<string, HTMLElement>();
}

/** whether every needed asset has been fully loaded */
export let finished = false;
/** load all sprites from manifest */
export async function loadAll(): Promise<void> {
        if (lock) return;

        finished = await load(manifest, onProgress, root, ext).then(ok => {
                if (!ok) lock = null; // allow a retry after any failure
                return ok;
        });

        return;
}

/** loads an asset actual load for loadAll(). */
async function load(onProgress: ((loaded: number, total: number) => void) | undefined, root: string, ext: string): Promise<boolean> {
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
                lock = null; // allow a retry
                return false;
        }

        sprites = staged;
        lock = false;
        return true;
}

/**
 * Gets a sprite set. A single-sprite set is an array of length 1.
 * @param key path stem of 
 * @returns the sprites in index order.return
 */
export function getAsset(key: string): HTMLImageElement[] {
        if (!) {
                console.error(`AssetLoader.get("${name}"): assets are not loaded yet. Await loadAll() before starting the game.`);
                return [new Image()];
        }

        const set: HTMLImageElement[] | undefined = sprites.get(name);

        if (!set) {
                console.error(`AssetLoader.get(): unknown sprite set "${name}". Is it in the sprite manifest?`);
                return [new Image()];
        }

        return set;
}
