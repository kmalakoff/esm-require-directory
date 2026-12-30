import type { RequireCallback, RequireOptions, RequireResult, RequireSettings } from './types.ts';
import worker from './worker.ts';

export type * from './types.ts';

import loader from './esm/import-file.ts';

const settings: RequireSettings = { extensions: ['.mjs'], esm: true, loader };

export default function requireDirectory(directory: string, callback: RequireCallback): void;
export default function requireDirectory(directory: string, options: RequireOptions, callback: RequireCallback): void;
export default function requireDirectory(directory: string): Promise<RequireResult>;
export default function requireDirectory(directory: string, options: RequireOptions): Promise<RequireResult>;
export default function requireDirectory(directory: string, options?: RequireOptions | RequireCallback, callback?: RequireCallback): void | Promise<RequireResult> {
  callback = typeof options === 'function' ? options : callback;
  options = typeof options === 'function' ? {} : ((options || {}) as RequireOptions);

  if (typeof callback === 'function') return worker(directory, options, settings, callback);
  return new Promise((resolve, reject) => worker(directory, options, settings, (err, results) => (err ? reject(err) : resolve(results as RequireResult))));
}
