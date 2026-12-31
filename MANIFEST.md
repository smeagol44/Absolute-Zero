# Download catalog

After the first publication the [downloads branch](https://github.com/smeagol44/Absolute-Zero/tree/downloads) provides [releases.json](https://raw.githubusercontent.com/smeagol44/Absolute-Zero/downloads/releases.json) and a readable list of downloads. Until then treat a missing catalog as unavailable. Never infer a game version from release dates.

The [machine-readable schema](catalog.schema.json) describes version 1. The catalog starts with the following empty catalog.

```json
{"schema":1,"products":{}}
```

Each key in `products` identifies one independent product. Read `products.game.latest` or `products.remaster.latest` and look up that version in the same product’s `releases` map. An absent product has no published version. Ignore unfamiliar product keys.

Each release has a stable `version` (three decimal components), a `tag`, a release page `url`, a `compatibility` object and a `files` array. Each file has a `name`, `platform` (windows, linux, steamdeck or all), `role`, HTTPS `url`, integer `size` in bytes and lowercase `sha256`. Select only the `application` role for a platform download. Check the compatibility requirements for media, formats and system support. The game and companion share a movie receipt format, independent of product versions.

Each release also provides its own `manifest.json` containing the product ID and release record. It describes the payload before the manifest and checksum list are added. The release checksum list covers the manifest. The catalog additionally describes both metadata files. Use the last valid catalog if an update is temporarily unavailable.
