<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportProfilesPanel

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The Import profiles page of the Build Size tab: choose an Import profile (Safe, Balanced, Small or the project's own; ImportProfile), edit its rules per kind of sound and texture, and preview what it would change in the whole project, a folder or an album: each file with how it is imported now and after, its size now and the estimated size, and the totals of the ticked rows (after a preview the changes that save are ticked; one that makes the file bigger on disk is left for you to tick). *Apply ticked* rewrites their `.import` files (the uid stays) and reimports them; the old files are kept in the editor's project metadata, so *Restore* brings each one back exactly. WAVs a rule wants as Ogg Vorbis are only listed as recommendations (Godot cannot convert them). Terrain sources and streamed textures are left alone. The Optimise buttons of the Music Albums tab and of the FileSystem dock's folders open this page on their album or folder (open_scope).

## Variables

| | | |
|---|---|---|
| `Array[ImportProfile]` | [profiles](#var-profiles) | `[]` |
| `Array` | [rows](#var-rows) | `[]` |
| `Dictionary` | [saved](#var-saved) | `{}` |

## Methods

| | |
|---|---|
| `void` | [reload_profiles](#method-reload-profiles)( `folder: String = ImportProfile.FOLDER` ) |
| `void` | [set_profiles](#method-set-profiles)( `list: Array[ImportProfile], selected: int = 0` ) |
| `ImportProfile` | [current_profile](#method-current-profile)() |
| `bool` | [select_profile](#method-select-profile)( `profile_name: String` ) |
| `Error` | [save_profile](#method-save-profile)() |
| `void` | [duplicate_profile](#method-duplicate-profile)() |
| `void` | [reset_profile](#method-reset-profile)() |
| `Dictionary` | [current_scope](#method-current-scope)() |
| `void` | [open_scope](#method-open-scope)( `scope: Dictionary, run_preview: bool = true` ) |
| `void` | [preview](#method-preview)( `context: Dictionary = {}` ) |
| `Array[String]` | [ticked_paths](#method-ticked-paths)() |
| `Dictionary` | [apply_ticked](#method-apply-ticked)() |
| `Array[String]` | [restore_paths](#method-restore-paths)( `paths: Array` ) |
| `void` | [use_saved](#method-use-saved)( `store: Dictionary` ) |

## Constants

- `const` **Plan** = `preload("res://addons/chroniclenode/editor_components/utility/import_profile_...`
- `String` **METADATA_SECTION** = `"chronicle_node_import_profiles"` - Where the old `.import` files are kept (per machine, in the editor's project metadata), so Restore brings them back
- `String` **METADATA_KEY** = `"saved_imports"`
- `int` **SCOPE_PROJECT** = `0`
- `int` **SCOPE_FOLDER** = `1`
- `int` **SCOPE_ALBUM** = `2`
- `Array[String]` **SHOW_CHOICES** = `["Changes and recommendations", "Changes", "Recommendations", "Unchanged and ...`
- `Array[String]` **TYPE_CHOICES** = `["Sounds and textures", "Sounds", "Textures"]`
- `String` **AUDIO_COMPRESS_TEXT** = `"Keep,None,IMA-ADPCM,QOA"`
- `String` **TEXTURE_MODE_TEXT** = `"Keep,Lossless,Lossy,VRAM compressed"`
- `String` **MIPMAPS_TEXT** = `"Keep,On,Off"`

## Variable descriptions

### Array[ImportProfile] profiles = [] {#var-profiles}

*No description yet.*

### Array rows = [] {#var-rows}

*No description yet.*

### Dictionary saved =  {#var-saved}

path -&gt; the text of its `.import` file before a profile changed it (for tests a page can use its own: see use_saved)

## Method descriptions

### void reload_profiles( folder: String = ImportProfile.FOLDER ) {#method-reload-profiles}

Reads the profiles of the project (the shipped ones are written first when missing) and keeps the chosen one

### void set_profiles( list: Array[ImportProfile], selected: int = 0 ) {#method-set-profiles}

Uses these profiles instead of the files (tests)

### ImportProfile current_profile() {#method-current-profile}

*No description yet.*

### bool select_profile( profile_name: String ) {#method-select-profile}

Chooses a profile by its name (true when found)

### Error save_profile() {#method-save-profile}

Saves the current profile to its file (a profile that has no file yet gets one in ImportProfile.FOLDER)

### void duplicate_profile() {#method-duplicate-profile}

Saves a copy of the current profile as a new profile and chooses it

### void reset_profile() {#method-reset-profile}

Puts back the shipped rules of Safe, Balanced or Small (the file is saved)

### Dictionary current_scope() {#method-current-scope}

The scope the controls say (or the files open_scope was given)

### void open_scope( scope: Dictionary, run_preview: bool = true ) {#method-open-scope}

Shows the page on a folder (&#123;"folder": ...&#125;), an album (&#123;"album": a SoundAlbum or DynamicMusic&#125;) or the whole project (&#123;&#125;) and previews it (the Optimise buttons)

### void preview( context: Dictionary = &#123;&#125; ) {#method-preview}

Lists what the current profile would change in the current scope. `context` for tests (see ImportProfilePlan.make_context); else it is read again each time.

### Array[String] ticked_paths() {#method-ticked-paths}

The paths of the ticked rows (shown ones)

### Dictionary apply_ticked() {#method-apply-ticked}

Applies the ticked changes: rewrites their `.import` files, keeps the old ones, reimports them (in the editor) and reads the rows again. Gives ImportProfilePlan.apply's result.

### Array[String] restore_paths( paths: Array ) {#method-restore-paths}

Puts back the old `.import` files of these paths (the ones a profile changed) and reimports them. Gives the paths restored.

### void use_saved( store: Dictionary ) {#method-use-saved}

Keeps the old files in this Dictionary instead of the editor's project metadata (tests)

