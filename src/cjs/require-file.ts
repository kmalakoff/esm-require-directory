import Module from 'module';

// `node -e`, `node -p` and stdin scripts define require and __filename as globals, so a typeof check alone
// sends the ESM build down the CJS branch there; only the CJS build has module-scoped bindings that differ from the globals.
const _require = typeof require !== 'undefined' && require !== global.require ? require : Module.createRequire(import.meta.url);
export type Callback = (error?: Error | null, module?: unknown) => void;

export default function requireFile(fullPath: string, callback: Callback): void {
  try {
    callback(undefined, _require(fullPath));
  } catch (err) {
    callback(err as Error | null);
  }
}
