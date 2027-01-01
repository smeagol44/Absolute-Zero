// Local examples only. No bytes from an actual release.
import { createHash } from 'node:crypto';
import { home } from '../docs/catalog.js';

function release(product, version) {
  const game = product === 'game';
  const tag = (game ? 'v' : 'remaster-v') + version;
  const base = (game ? 'Absolute-Zero' : 'Remaster-Cinematics') + '-v' + version;
  const compatibility = {
    movie_receipt: 1, windows: 'x64', linux: 'x86-64, Vulkan',
    media: 'Installed PS1 SLUS-00476 bank in the same user profile',
    requires: 'Absolute Zero with PS1 install and receipt v1 playback'
  };
  const files = [];
  function add(name, role, size, platform = 'all') {
    const url = `${home}/releases/download/${tag}/${name}`;
    files.push({ name, role, platform, size, url,
      sha256: createHash('sha256').update('Example only ' + url).digest('hex') });
  }
  add(base + '-Windows-x64.zip', 'application', game ? 7621454 : 142352067, 'windows');
  add(base + '-Linux-x86_64.AppImage', 'application', game ? 6843200 : 128546930, 'linux');
  if (game) {
    delete compatibility.requires;
    compatibility.media = 'N64 USA Rev. 0 for gameplay, PS1 SLUS-00476 for movies';
    compatibility.linux += ', glibc >= 2.34';
    compatibility.steamdeck = 'x86-64, Vulkan, glibc >= 2.31';
    compatibility.archipelago_minimum = '0.6.7';
    add(base + '-SteamDeck-x86_64.AppImage', 'application', 8014593, 'steamdeck');
    add('mkmsz.apworld', 'archipelago', 214156);
    add('Archipelago-examples.zip', 'examples', 12404);
  }
  add('AppImage-runtime-source.tar', 'source', 1284608);
  add('INSTALL.md', 'install', 2905);
  add('NOTICES.md', 'licenses', 1610);
  add('RELEASE-NOTES.md', 'changelog', 1845);
  add('manifest.json', 'manifest', 3241);
  add('SHA256SUMS.txt', 'checksums', 954);
  return { version, tag, url: `${home}/releases/tag/${tag}`, compatibility, files };
}

function stream(product, versions) {
  return { latest: versions[0], releases: Object.fromEntries(
    versions.map(version => [version, release(product, version)])) };
}

export function example() {
  return { schema: 1, products: {
    game: stream('game', ['0.15.0', '0.14.1', '0.14.0']),
    remaster: stream('remaster', ['0.4.2', '0.4.1'])
  } };
}
