---
title: Options and keys
description: The plugin options, the keys it can use, and the class it exports.
---

## Options

Pass options as the second item of a `[name, options]` pair:

```js
// jest.config.js
module.exports = {
  watchPlugins: [
    [
      'jest-watch-suspend',
      { key: 'x', prompt: 'pause test runs', 'suspend-on-start': true }
    ]
  ]
}
```

| Option | Default | Meaning |
| --- | --- | --- |
| `key` | `'s'` | The key that suspends and resumes. |
| `prompt` | `'suspend watch mode'` | The menu text shown after `Press s to` while runs are on. |
| `suspend-on-start` | `false` | Start watch mode with runs off. |

- While runs are off, the menu always reads `resume watch mode`. `prompt` does not change it.
- An option set to `null` keeps its default.
- Give `suspend-on-start` a boolean. The string `'false'` starts watch mode suspended.

## Choosing a key

Use a single character. The key is case sensitive: `'S'` means Shift+S. A longer string such as `'ss'` appears in the menu, but no key press matches it.

| Key | Result |
| --- | --- |
| `q`, `u`, `i` | Jest refuses to start: the key is reserved. |
| `a`, `f`, `o` | Jest's own command for that key also runs on the same press. |
| `p`, `t` | The plugin replaces Jest's filename or test name filter. |

If another watch plugin uses the same key, Jest refuses to start. Change one of the two.

## Keys in watch mode

| Key | While runs are off |
| --- | --- |
| `s` (or your `key`) | Resumes and starts a run. |
| `p`, `t` | Set a filter as usual. It applies when tests next run. |
| `a`, `o` | Change which tests are selected. No test runs. |
| `f` | Turns "only failed tests" mode on or off. No test runs. |
| `Enter` | No test runs. |
| `q` | Quits. |

## The exported class

You only need this to build on the plugin or to test it. To use the plugin, the configuration above is enough.

The package has one export, the default export: a class that Jest constructs and calls. Its option type is not exported.

### constructor

```text
new WatchSuspendPlugin({ config }: {
  config: Partial<{ key: string; prompt: string; 'suspend-on-start': boolean }>
})
```

Returns a plugin with the defaults filled into `config`. The `suspend` property holds the current state.

```ts
import WatchSuspendPlugin from 'jest-watch-suspend'

const plugin = new WatchSuspendPlugin({ config: { key: 'x' } })

console.log(plugin.config) // => { 'suspend-on-start': false, key: 'x', prompt: 'suspend watch mode' }
console.log(plugin.suspend) // => false
```

### getUsageInfo

```text
getUsageInfo(): { key: string; prompt: string }
```

Returns the key and menu text for the current state.

```ts
import WatchSuspendPlugin from 'jest-watch-suspend'

const plugin = new WatchSuspendPlugin({ config: { prompt: 'pause' } })
console.log(plugin.getUsageInfo()) // => { key: 's', prompt: 'pause' }

plugin.suspend = true
console.log(plugin.getUsageInfo()) // => { key: 's', prompt: 'resume watch mode' }
```

### run

```text
run(globalConfig: Partial<{ verbose: boolean }>): Promise<boolean>
```

Flips between suspended and running. It resolves to `true` when runs are on again, which tells Jest to start one. When it suspends, it prints `Test is suspended.` through `plugin.log`.

```ts
import WatchSuspendPlugin from 'jest-watch-suspend'

const plugin = new WatchSuspendPlugin({ config: {} })

console.log(await plugin.run({})) // => false
console.log(plugin.suspend) // => true
console.log(await plugin.run({})) // => true
console.log(plugin.suspend) // => false
```

### apply

```text
apply(jestHooks: any): void
```

Returns nothing. It registers two Jest hooks: `shouldRunTestSuite`, which answers `false` while suspended, and `onTestRunComplete`, which prints `Test is suspended.` while suspended.

```ts
import WatchSuspendPlugin from 'jest-watch-suspend'

const plugin = new WatchSuspendPlugin({ config: { 'suspend-on-start': true } })
let shouldRunTestSuite: () => boolean = () => true

plugin.apply({
	shouldRunTestSuite(hook: () => boolean) {
		shouldRunTestSuite = hook
	},
	onTestRunComplete() {}
})

console.log(shouldRunTestSuite()) // => false
plugin.suspend = false
console.log(shouldRunTestSuite()) // => true
```
