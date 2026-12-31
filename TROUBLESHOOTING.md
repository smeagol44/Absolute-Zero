# Troubleshooting

## The program will not start

- **Windows** — Extract the whole ZIP again and open the executable from the new folder. Check the release checksum. If Windows warns about an unsigned application, verify its origin before deciding whether to run it.
- **Linux** — Check execute permission and Vulkan drivers. Without FUSE, try `./package.AppImage --appimage-extract-and-run` with the actual filename.
- **Deck** — Start the Deck AppImage in Desktop Mode first. Check the Steam shortcut after renaming a download and disable forced compatibility tools.

## Installation refuses my game

Gameplay needs the original US Rev. 0 Nintendo 64 cartridge in big-endian format. A patched or randomized image will fail verification. Use the built-in Randomizer after installation. For PlayStation movies select a raw disc image with the original sectors. A cooked ISO or folder of extracted files lacks the required data. Check free space and profile write access before retrying.

## The companion cannot find the movies

Open the original gallery in the game first. Check that the two programs use the same account and compatible releases. Let one movie finish, keep its hidden receipt, then reopen it from the gallery. The player uses the original when verification fails. A stopped movie starts over on the next run.

## Multiplayer will not connect

Compare game versions, rules and installed fighter choices. For Archipelago, confirm the exact slot name, server and current port with the host privately. Do not post invitations, addresses or passwords.

## Still stuck?

Open a [report](https://github.com/smeagol44/Absolute-Zero/issues/new/choose) with the product, version, platform, steps and expected result. Type a short, redacted error message. Keep diagnostics, crash dumps, logs, profiles, replays and all original or generated media private.
