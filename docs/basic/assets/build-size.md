# Build size

The **Build Size** tab (Assets) tells you what your project weighs and where it could weigh less. It only **reads** the files: it changes nothing in your project (apart from the *always include* list below). Press **Scan**; it takes a few seconds.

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
| **Texture streaming** | The textures of your in-game 3D objects, and the switch to Godot 4.8's streamed import ([below](#texture-streaming)) |

**Save as Markdown** writes the whole report to `res://build_size_report.md`.

## Sounds

| Advice | When | Saves |
|---|---|---|
| **Ogg Vorbis** instead of WAV | A WAV of eight seconds or more (music, long ambience) | about nine tenths |
| **Force Mono** | A stereo sound in a folder of positional or short sounds (footsteps, impacts, voices, spells, interface). A sound placed in the world is mixed down to mono anyway | half |
| **Compress Mode QOA** | A short WAV that is not compressed (the import setting *Compress > Mode* is *Disabled*) | about four fifths |

Change these in the **Import** dock of the editor (select the sounds, change the setting, **Reimport**). The numbers are Godot's rough ones: the real saving depends on the sound.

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

Import profiles that apply these settings to a whole folder at once, and an export that leaves unused files out, are planned.

## Texture streaming

Godot 4.8 can **stream** textures: a streamed texture keeps on the graphics card only the mip levels the camera needs. A rock 200 m away holds a 256 pixel version; walk up to it and the larger levels load. In an open world full of props, characters and trees this saves a lot of **video memory**.

It does **not** make the game smaller to download: a streamed texture is a file of about the same size (always VRAM compressed, with all its mip levels). It is about the memory of the graphics card, so a game runs on smaller cards and with more on screen.

### What to stream, and what not

| Stream | Keep normal |
|---|---|
| **Props and world assets** (houses, crates, rocks, ruins) | **Interface** textures, icons, fonts, cursors: they are 2D and always shown whole |
| **Characters**: bodies, faces, hair, armour and weapons | **Sky** textures (a panorama, cloud pictures): the sky gives the streaming no feedback, so a streamed sky stays at its smallest level and looks blurry |
| **Foliage**: trees, bushes, grass cards (the foliage shaders stream with no change) | **Terrain** textures: see below |
| **VFX** textures of effects seen in the world | Small textures (256 pixels or less): there is nothing to save |

Everything the toolkit draws in 3D works with streamed textures: the standard materials (triplanar too), the foliage shaders, the character shaders and your own spatial shaders. The level a texture needs is worked out from what is actually drawn on screen, so a texture that repeats many times over a surface needs a smaller level than one stretched over it.

**The terrain cannot stream.** The terrain copies its textures into texture arrays when the world loads, and Godot has no streamed texture array. Its memory is set by the **Library texture size** of the [Terrain Settings](/basic/game-settings/terrain-settings) (512, 1024 or 2048) and the **Texture size** of each terrain detail level (Low and Medium make them half size); in the game the terrain lets go of the source files once the arrays are made. A texture that a world asset uses as well as the terrain can still be streamed: the terrain reads the full picture from the file either way.

What the terrain sources **weigh in your project** is another matter: the terrain only reads them, so they need no mipmaps, no VRAM compression and no more pixels than the Library texture size. Terrain rows whose import is bigger say so in the **Note** column (*Imported 2048 x 2048: 4x the pixels the terrain uses*, *VRAM compressed, recommended Lossless*); tick them and press **Fit ticked terrain sources**, or **Fit all terrain sources**. See [Source imports](/basic/assets/terrain-textures#source-imports).

### The Texture streaming page

The last page of the Build Size tab.

1. Press **Scan textures**. It lists **only the textures of in-game 3D objects**: what the skeletons and character meshes, the world assets and foliage, the equipment meshes, the terrain textures and the VFX use (it follows their scenes, materials and models). Interface textures, icons and the toolkit's own editor textures are never listed.
2. Each row shows the **group** it came from, how it is **imported** (*VRAM compressed*, *lossless*, *Streamed* ...), its **size** in pixels and its imported size. Hover the file to see what uses it. Terrain rows are greyed out and say *cannot stream* (they can be ticked for the Fit buttons only).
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
- Class reference: [TextureStreamingScan](/advanced/editor/tools/texture-streaming-scan), [TextureStreamingPanel](/advanced/editor/assets/texture-streaming-panel).
