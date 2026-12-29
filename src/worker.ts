import walk from './lib/walk.ts';

import type { RequireCallback, RequireOptions, RequireOptionsInternal, RequireSettings } from './types.ts';

export default function worker(directory: string, options_: RequireOptions, settings: RequireSettings, callback: RequireCallback): void {
  const options = { ...settings, ...options_ } as RequireOptionsInternal;
  options.default = options_.default === undefined ? true : options_.default;
  options.extensions = options_.extensions === undefined ? settings.extensions : options_.extensions;
  options.loader = settings.loader;
  options.esm = settings.esm;
  if (options.paths && options.filename === undefined) options.filename = true;

  walk(directory, options, callback);
}
