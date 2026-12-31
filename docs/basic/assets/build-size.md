# Build size

The **Build Size** tab (World Builder) tells you what your project weighs and where it could weigh less. **Scan** only **reads** the files: it changes nothing in your project (apart from the *always include* list below). It takes a few seconds. The [Import profiles](#import-profiles) and [Texture streaming](#texture-streaming) pages change import settings, and only when you press their buttons.

A game is usually big for three reasons: **pictures** that are bigger than they need to be, **asset packs** with hundreds of files the game never uses, and **sounds** kept in a form that is too big. The tab finds all three.

## The tabs

| Tab | What it shows |
|---|---|
| **Summary** | What could go, in four lines: files nothing uses, duplicate files, oversize pictures, sounds with a smaller import setting. And the whole size, counted and as the editor imported it |
| **By kind** | Pictures, sounds, models, scenes, resources, scripts: how many files and how big. *Imported* is the size of the copies the editor made (what the game really loads), which is smaller than the source files for pictures and sounds |
| **By folder** | The biggest folders (two levels deep) |
| **Largest** | The 30 biggest files |
| **Duplicates** | Files with exactly the same content (an asset pack that has its textures twice). Keep one copy and point everything at it |
| **Textures** | Pictures with a side longer than the **Picture side limit** (4096 pixel textures for a small prop), and big pictures imported *lossless*. Halving both sides leaves a quarter of the size |
| **Sounds** | WAV files that could be smaller, and what to change (below) |
| **Unused** | Files in the asset folders that nothing uses |
| **Import profiles** | Smaller import settings for many sounds and pictures at once, by kind, with a preview of the saving first ([below](#import-profiles)) |
| **Texture streaming** | The textures of your in-game 3D objects, and the switch to Godot 4.8's streamed import ([below](#texture-streaming)) |
| **Missing files** | Files that something uses and that are not there, and who uses a file ([below](#missing-files)) |

**Save as Markdown** writes the whole report to `res://build_size_report.md`.

## Sounds

| Advice | When | Saves |
|---|---|---|
| **Ogg Vorbis** instead of WAV | A WAV of eight seconds or more (music, long ambience) | about nine tenths |
| **Force Mono** | A stereo sound in a folder of positional or short sounds (footsteps, impacts, voices, spells, interface). A sound placed in the world is mixed down to mono anyway | half |
| **Compress Mode QOA** | A short WAV that is not compressed (the import setting *Compress > Mode* is *Disabled*) | about four fifths |

Change these in the **Import** dock of the editor (select the sounds, change the setting, **Reimport**), or let an [import profile](#import-profiles) do it for many sounds at once. The numbers are Godot's rough ones: the real saving depends on the sound.

## Files nothing uses

The tab follows **every reference**: from everything in your data folder (`src/`), the scenes and scripts of the toolkit, the main scene, the icon and the autoloads, through scenes, resources, materials, meshes and imported models, and every `"res://..."` path written in a script. What is left in the asset folders (`res://assets/`) is **not used by anything**: it is in your project, in the editor, and in every export that exports all resources.

Two things it cannot see:

- **A path a script makes**, such as `"res://assets/sounds/" + name + ".wav"`. Put the folder in the **Always include** box (a folder ends in `/`, a file does not, one per line). The list is saved in the project setting `chronicle_node/build_size/always_include`.
- **A file the game loads by something other than a reference** (a mod folder, a downloaded pack). Put that in the list too.

Before you delete anything: **look at the list, then move the files out of the project** (a folder next to it) and play. Nothing is lost if you were wrong, and the file is easy to put back.

## What to do with the findings

| You found | Do this |
|---|---|
| Unused files | Move them out of the project. The biggest wins are whole unused packs and source files of models whose meshes were already extracted |
| Duplicates | Keep one, point the scenes at it, delete the other |
| Oversize pictures | Resize the source to the limit, or set **Process > Size limit** in the import settings |
| Lossless pictures that are big | Import them as **VRAM Compressed** (3D) |
| Sounds | The changes of the table above |

The [Import profiles](#import-profiles) page applies these settings to many files at once. An export that leaves unused files out is planned.

## Missing files

The **Missing files** page answers two questions. It only reads the project.

- **Find Missing Files** lists every file that something uses and that is not there. Under each file you see who uses it, and who uses those: a bed, the tower it stands in, the world the tower stands in.
- **Who Uses This?** lists who uses one file, or anything in one folder. Look here before you delete it. You also get here with a right click on a file or folder in the FileSystem panel > **Who Uses This?**

Godot asks before you delete a file that is in use, but only in its FileSystem panel, only about the direct users, and not about a path that is kept as a text (the model of an item). A file deleted outside Godot gives no question at all. So the toolkit shows **one window** when files that others use disappear while the editor is open, with who uses them. Files that nobody uses are not mentioned.

A double click on a row shows the file in the FileSystem panel. Two things do not show here: a path that a script puts together, and what is kept by its name alone, like a visual effect ([its own search](./vfx.md)).

## Import profiles

The **Import profiles** page changes the import settings of many sounds and pictures at once, by kind: the advice of the tables above, applied for you. You see what it would change and save **before** anything changes, you choose the files, and every change can be undone.

It is **optional**, and nothing is chosen for you: the page starts with *Choose a profile...*, and **nothing changes an asset's import unless you choose a profile, preview it and press Apply ticked**. Adding assets to your project never changes how they are imported; until you use this page, they keep the import settings you gave them.

### The three strengths

| Strength | Sounds | Pictures |
|---|---|---|
| **Safe** | WAVs shorter than 8 seconds compressed with QOA. Nothing is made mono | At most 4096 pixels; the compression is not changed |
| **Balanced** | Effects and interface sounds: QOA and mono. Ambience: QOA, Ogg Vorbis recommended from 8 seconds. Voice: QOA, mono, 32 kHz, Ogg Vorbis recommended. Music: left as it is, Ogg Vorbis recommended | Characters and equipment at most 2048, world assets at most 1024, the three VRAM compressed with mipmaps. VFX and other pictures at most 2048 (compression kept). Interface: no limit, lossless |
| **Small** | Like Balanced, with voice at 24 kHz | Like Balanced, with every 3D picture at most 1024 |

Some files are never changed by a profile:

- **Terrain textures**: the [Terrain Settings](/basic/game-settings/terrain-settings) fit them to what the terrain uses (see [Source imports](/basic/assets/terrain-textures#source-imports)). A picture a world asset shares with the terrain is left alone too.
- Textures imported as **Texture2D Streamed**: they belong to the [Texture streaming](#texture-streaming) page.
- The world map pictures and heightmaps of your worlds, and everything in `addons/`.

**How the kind of a file is found.** A sound by its folder in the [Sound Library](/basic/audio/sound-library): music, atmospheric ambience, entity voices and voice lines, interface sounds; every other folder holds effects. Every track of a music album or a dynamic music is music. A picture by what uses it (characters, equipment, world assets, VFX, terrain: the same search as the Texture streaming page); else it is an interface picture (the icon library, or a folder named `ui`, `icons`, `hud`, `menus` ...) or *other*.

**Your own profile.** A profile is a file in `src/data/config_data/import_profiles/`. **Edit rules** shows its rules. Per kind of sound: the WAV compression, *Only shorter than* (seconds), *Mono*, *Max rate* and *Ogg Vorbis from* (seconds, or never). Per kind of picture: *Size limit*, *Compression* (Keep, Lossless, Lossy, VRAM compressed) and *Mip levels*. **Save profile** writes it, **Duplicate** makes your own copy, **Reset to shipped** puts Safe, Balanced or Small back as they came.

### Ogg Vorbis: a recommendation, not a change

Godot cannot turn a WAV into Ogg Vorbis: there is no import setting for it. An Ogg or MP3 file has no quality or mono setting either; it is played as the file is. So where a profile wants Ogg Vorbis for a WAV, the page does **not** change it. The row is a **recommendation** with the size the Ogg file would have (about 64 kbit/s for mono, more for stereo), and the totals say how much converting them all would save.

Convert them outside Godot (Audacity, ffmpeg ...), put the `.ogg` file in place of the WAV and choose it where the WAV was used. The same goes for a stereo Ogg file whose rule wants mono: export it again as mono.

If you would rather keep a kind of sound as WAV, set its *Ogg Vorbis from* to *never*: the profile then applies its WAV settings (QOA, mono, max rate) instead.

### Preview, apply, restore

1. Choose a profile (**Preview the saving** and **Apply ticked** stay off until you do) and what to look at: the **whole project**, **a folder** or **a music album**, and press **Preview the saving**. The page keeps your choice while the editor is open; it is never saved as a default.
2. Each row shows the file, its kind, how it is imported **now** and **after**, its imported size now and the **estimated** size after, and a note. A sound's estimate is exact, and so is a VRAM compressed picture's; a lossless picture's is within about a third. The totals count the ticked rows.
3. The changes that save are ticked. A change that makes a file **bigger** on disk is shown but not ticked: a lossless picture made VRAM compressed can take more room in the build, yet it takes far less on the graphics card (the note gives the video memory before and after). Tick it if video memory matters more to you.
4. Read the **warnings**: an interface picture that would be VRAM compressed (it would look blurry), a normal map made lossy or with its normal map setting off, a picture made more than twice smaller by the importer (fine detail may shimmer; a smaller picture made in a paint program looks better).
5. **Apply ticked**. Each ticked file's `.import` file gets only the settings that change: its uid and every other setting stay, so everything that uses the file keeps it. The files are then reimported.
6. **Restore ticked** or **Restore all** puts back the exact import file each one had and reimports it. The old files are remembered on your computer (in the editor's settings of the project), so restore on the computer where you applied. With version control, discarding the changed `.import` files does the same.

The **Show** filter picks changes, recommendations, unchanged files or the files a profile changed (to restore them); **Type** picks sounds or pictures.

### Optimize buttons

- **Audio > Music Albums**: the **Optimize...** button of an album opens the page on its tracks.
- **FileSystem dock**: right-click a folder > **Optimize imports (Build Size)...** opens the page on that folder.

If you have not chosen a profile yet, the page asks for one and previews nothing; once you have, it previews at once. Either way nothing changes until you press **Apply ticked**.

## Texture streaming

Godot 4.8 can **stream** textures: a streamed texture keeps on the graphics card only the mip levels the camera needs. A rock 200 m away holds a 256 pixel version; walk up to it and the larger levels load. In an open world full of props, characters and trees this saves a lot of **video memory**.

It does **not** make the game smaller to download: a streamed texture is a file of about the same size (always VRAM compressed, with all its mip levels). It is about the memory of the graphics card, so a game runs on smaller cards and with more on screen.

### What to stream, and what not

| Stream | Keep normal |
|---|---|
| **Props and world assets** (houses, crates, rocks, ruins) | **Interface** textures, icons, fonts, cursors: they are 2D and always shown whole |
| **Characters**: bodies, faces, hair, armor and weapons | **Sky** textures (a panorama, cloud pictures): the sky gives the streaming no feedback, so a streamed sky stays at its smallest level and looks blurry |
| **Foliage**: trees, bushes, grass cards (the foliage shaders stream with no change) | **Terrain** textures: see below |
| **VFX** textures of effects seen in the world | Small textures (256 pixels or less): there is nothing to save |

Everything the toolkit draws in 3D works with streamed textures: the standard materials (triplanar too), the foliage shaders, the character shaders and your own spatial shaders. The level a texture needs is worked out from what is actually drawn on screen, so a texture that repeats many times over a surface needs a smaller level than one stretched over it.

**The terrain cannot stream.** The terrain copies its textures into texture arrays when the world loads, and Godot has no streamed texture array. Its memory is set by the **Library texture size** of the [Terrain Settings](/basic/game-settings/terrain-settings) (512, 1024 or 2048) and the **Texture size** of each terrain detail level (Low and Medium make them half size); in the game the terrain lets go of the source files once the arrays are made. A texture that a world asset uses as well as the terrain can still be streamed: the terrain reads the full picture from the file either way.

What the terrain sources **weigh in your project** is another matter: the terrain only reads them, so they need no mipmaps, no VRAM compression and no more pixels than the Library texture size. Terrain rows whose import is bigger say so in the **Note** column (*Imported 2048 x 2048: 4x the pixels the terrain uses*, *VRAM compressed, recommended Lossless*); tick them and press **Fit ticked terrain sources**, or **Fit all terrain sources**. See [Source imports](/basic/assets/terrain-textures#source-imports).

### The Texture streaming page

The last page of the Build Size tab.

1. Press **Scan textures**. It lists **only the textures of in-game 3D objects**: what the skeletons and character meshes, the world assets and foliage, the equipment meshes, the terrain textures and the VFX use (it follows their scenes, materials and models). Interface textures, icons and the toolkit's own editor textures are never listed.
2. Each row shows the **group** it came from, how it is **imported** (*VRAM compressed*, *lossless*, *Streamed* ...), its **size** in pixels and its imported size. Hover the file to see what uses it. Terrain rows are grayed out and say *cannot stream* (they can be ticked for the Fit buttons only).
3. Filter by **Group** or **Import**, tick the textures (or **Tick all shown**) and press **Switch ticked to streamed**. The import of each ticked texture is changed to *Texture2D Streamed* and it is reimported. Its uid stays, so every scene, material and record that uses it keeps it.
4. **Restart the editor** when asked: a texture the editor has already loaded keeps its old type until then (the Output may show *Compressed texture file is corrupt* for it in the meantime).
5. **Switch ticked back to normal** undoes it: the texture gets back the import settings it had before (they are remembered on your computer; if they are not known, it becomes *VRAM compressed* with mipmaps, what Godot gives a 3D texture).

You can also do this by hand: select the textures in the FileSystem dock, **Import** tab, **Import As: Texture2D Streamed**, **Reimport**.

### Turning it on

Streaming is **off** until you turn it on. The page shows the project settings (Project Settings > Rendering > Textures > Streaming):

| Setting | What it does |
|---|---|
| **Enabled** | Turns streaming on. Read when the game or the editor starts: **restart the editor** after changing it. Off, a streamed texture loads whole, like a normal one |
| **Memory budget enabled**, **Memory budget (MB)** | Lowers the resolution of streamed textures so they all fit in this much video memory (512 MB by default) |
| Min LOD, Max LOD | The largest and the smallest level a texture may use (0 is the full size; with the default max of 3 a texture always keeps at least its level of an eighth of the width, 256 pixels for a 2048 texture) |
| Max ops per second, Inactivity decay | How fast levels load, and how long an unused level stays |

Streaming works with the **Forward+** and **Mobile** renderers, not with Compatibility. To see it work, play the game and open **Debugger > Monitors**: *Streaming Texture Mem Used* rises as you walk up to streamed objects and falls as you walk away.

A good start: stream the big textures (1024 pixels and more) of world assets, foliage, characters and equipment, turn streaming on, restart, and play a busy area. If something looks blurry when close, it is a texture whose shader works out its own texture coordinates in an unusual way: switch it back.

## See also

- [Audio](/basic/audio/sound-library), [Terrain textures](/basic/assets/terrain-textures), [File types](/basic/assets/file-types).
- Class reference: [ImportProfile](/advanced/game-settings/config/import-profile), [ImportAudioRule](/advanced/game-settings/config/import-audio-rule), [ImportTextureRule](/advanced/game-settings/config/import-texture-rule), [ImportProfilePlan](/advanced/editor/tools/import-profile-plan), [ImportProfilesPanel](/advanced/editor/assets/import-profiles-panel), [TextureStreamingScan](/advanced/editor/tools/texture-streaming-scan), [TextureStreamingPanel](/advanced/editor/assets/texture-streaming-panel).
