# @proangular/prettier-config

Shared [Prettier](https://prettier.io) configuration for Angular and TypeScript
projects. It sets an 80-character line width, sorts and groups imports, and
formats HTML with Prettier's Angular parser.

## Setup

1. Install the package. npm adds Prettier and the import sorting plugin with it,
   because both are peer dependencies:

   ```sh
   npm install -D @proangular/prettier-config
   ```

2. Create `.prettierrc.json` in the root of the repository with this one line:

   ```json
   "@proangular/prettier-config"
   ```

3. Remove any other Prettier configuration: `prettier.config.*`, `.prettierrc`
   and the `prettier` key in `package.json`.
4. Add the scripts to `package.json`:

   ```json
   {
     "scripts": {
       "format": "prettier --write .",
       "format:check": "prettier --check ."
     }
   }
   ```

Run Prettier from inside the repository. It looks for the plugin from the folder
it is started in.

Each repository keeps its own `.prettierignore`. A one-line configuration takes
no overrides, so a setting that should change is changed here and reaches every
repository with the next update.

## Settings

[index.json](index.json) holds every setting. These are the ones that shape code
the most:

- Lines wrap at 80 characters, in Markdown prose too.
- Strings use single quotes, and multi-line lists end with a trailing comma.
- Line endings are LF. On Windows, add `* text=auto eol=lf` to `.gitattributes`
  so Git checks files out the same way.
- `*.html` files use the Angular parser, which understands control flow blocks
  such as `@if` and `@switch`.

### Import order

[@trivago/prettier-plugin-sort-imports](https://github.com/trivago/prettier-plugin-sort-imports)
sorts imports into these groups, with a blank line between them. Imports are
alphabetical inside each group, and so are the names inside each import.

1. Node built-ins (`node:`)
2. Angular (`@angular/`)
3. RxJS
4. Other packages
5. `shared/`
6. `src/environments`
7. One group for each standard folder in `src/app`, in alphabetical order:
   `codecs`, `components`, `constants`, `decorators`, `directives`, `enums`,
   `guards`, `layout`, `models`, `pages`, `pipes`, `providers`, `routing`,
   `services`, `signals`, `testing`, `types` and `utilities`
8. Anything else in `src/`
9. Relative imports

Import a folder's barrel (`src/app/components`) or a file inside it
(`src/app/components/card/card`). Both land in that folder's group.

## Versions

The major version matches the Angular major the settings are written for, so
`22.x.x` goes with Angular 22.

## Development

You need the Node and npm versions listed under `engines` in `package.json`.

```sh
npm ci
npm run format:check
npm run typecheck
npm test
```

The tests format each `fixtures/*.input.*` file through the repository's own
`.prettierrc.json` and compare the result with the matching `*.expected.*` file.
To change a setting, edit `index.json` and update the fixtures to show the
difference.

See [Releasing](.docs/releasing.md) for how a version gets to npm.

## License

[MIT](LICENSE)
