# Install and play

Get the package for your system and `SHA256SUMS.txt` from the **same** [release](https://github.com/smeagol44/Absolute-Zero/releases). Compare the full SHA-256 value before opening a download. In the examples, substitute your actual filename.

- Windows PowerShell — `Get-FileHash -Algorithm SHA256 .\package.zip`
- Linux or Steam Deck — `sha256sum package.AppImage`

If the result differs, discard the file and download it again. The checksum detects a damaged or different download. Check that the release belongs to `smeagol44/Absolute-Zero`.

## Launch

| System | Instructions |
| --- | --- |
| Windows x64 | Extract the entire ZIP to a new folder. Keep the DLL, licenses and subfolders with the executable. Run `absolute-zero.exe` for the game or `absolute-zero-remaster.exe` for the companion. |
| Linux x86-64 | Install a working Vulkan driver. In Properties → Permissions allow the AppImage to run as a program, then open it. From a terminal use `chmod +x package.AppImage` and `./package.AppImage`. |
| Steam Deck | In Desktop Mode, make the Steam Deck game AppImage executable, then add it to Steam as a non-Steam game. Leave Proton off. |

## First launch

1. For gameplay, select **Browse** or drop your own clean 16 MiB, big-endian Nintendo 64 USA Rev. 0 `.z64` file on the window. Wait for verification and installation to finish. The original stays unchanged.
2. Choose **Single Player → Story** to begin. Use the arrow keys and Enter, or the D-pad and A. Escape or B goes back. Find bindings under **Options → Controls**.
3. To add the optional US PlayStation disc (SLUS-00476), open **Extras → Advanced → Install ROM or PS1 disc**. Select the single-track MODE2/2352 CUE beside its BIN, or the raw BIN. You can also install the disc at first launch and watch movies without the cartridge.
4. With both installed, choose **Options → Video → Presentation** to switch styles outside gameplay.

## Remaster Cinematics

Install the PlayStation disc in Absolute Zero first. Open the companion separately under the same OS account. Leave several GB free. **Start** processes unfinished movies offline. **Skip** moves past the current movie until the next batch. **Stop** and **Quit** preserve completed movies.

Use **Open Cinematics Folder** to find the results. Keep the hidden `.remaster` folder with them. Compatible game versions use finished movies automatically and fall back to the installed originals. Keep your copies local.

## Archipelago

Players can create their slot YAML under **Extras → Archipelago Konfig** and connect under **Multiplayer → Archipelago**. Share your player file privately with the generator. The client is built in.

The generator installs the matching `mkmsz.apworld` with the Archipelago Launcher (0.6.7 or later), restarts the launcher and generates with one YAML file per slot. The optional examples ZIP contains editable starting points.

## Updating

Close both programs. Back up your profile before updating. Install a ZIP in a fresh folder or replace the appropriate AppImage. Keep your existing profile and update each product separately. Check release notes before downgrading.

| System | Default profile |
| --- | --- |
| Windows | `%APPDATA%\AbsoluteZero\` |
| Linux and Deck | `~/.local/share/AbsoluteZero/` |
