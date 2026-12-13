<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# AudioDatabaseEditor

**Inherits:** [VBoxContainer](https://docs.godotengine.org/en/stable/classes/class_vboxcontainer.html)

The editor of the Audio tab (Audio &gt; Sound Library): the sound effects, music and ambience of the audio library as a tree, with a search bar, an import button, a player to listen to a sound, and the checks of the library. A list of sounds (a type of a category, the footsteps of a surface, a voice) has a **Sound variation** drop-down: how its sounds vary each play (Default = the row of their kind in Gameplay Config &gt; General &gt; Sound variation), saved in src/data/config_data/sound_variations.tres (SoundVariationOverrides); the tab warns about settings whose folder is gone.

## Variables

| | | |
|---|---|---|
| `DialogManager` | [dialog_manager](#var-dialog-manager) | `null` |
| `Dictionary` | [sfx_data](#var-sfx-data) | `{}` |
| `Dictionary` | [expanded_categories](#var-expanded-categories) | `{}` |
| `String` | [selected_sfx_category](#var-selected-sfx-category) | `""` |
| `String` | [selected_sfx_type](#var-selected-sfx-type) | `""` |
| `String` | [selected_sfx_name](#var-selected-sfx-name) | `""` |
| `String` | [selected_sfx_path](#var-selected-sfx-path) | `""` |
| `AudioStreamPlayer` | [audio_player](#var-audio-player) |  |
| `AudioStream` | [current_audio_stream](#var-current-audio-stream) |  |
| `bool` | [is_seeking](#var-is-seeking) | `false` |
| `Timer` | [update_timer](#var-update-timer) |  |
| `FileDialog` | [file_dialog](#var-file-dialog) |  |
| `Dictionary` | [current_import_context](#var-current-import-context) | `{} # Store import context to avoid lambda scope issues` |
| `VBoxContainer` | [variation_box](#var-variation-box) | `null` |
| `Label` | [variation_title](#var-variation-title) | `null` |
| `RandomStyleField` | [variation_field](#var-variation-field) | `null` |
| `String` | [variation_key](#var-variation-key) | `""` |
| `String` | [variation_kind](#var-variation-kind) | `""` |
| `HBoxContainer` | [stale_box](#var-stale-box) | `null` |
| `Label` | [stale_label](#var-stale-label) | `null` |

## Methods

| | |
|---|---|
| `Dictionary` | [variation_list_of](#method-variation-list-of)( `metadata: Dictionary` ) |
| `void` | [show_variation](#method-show-variation)( `list: Dictionary` ) |
| `void` | [refresh_stale_warning](#method-refresh-stale-warning)() |
| `void` | [forget_stale_variations](#method-forget-stale-variations)() |
| `Array[String]` | [voice_line_warnings](#method-voice-line-warnings)( `character: String, line: String, code: String` ) *static* |
| `void` | [set_subtitle](#method-set-subtitle)( `character: String, line: String, code: String, text: String` ) *static* |
| `Error` | [import_language_recording](#method-import-language-recording)( `source_path: String, character: String, line: String, code: String` ) *static* |

## Variable descriptions

### DialogManager dialog_manager = null {#var-dialog-manager}

The dialogs of the editor (set by the main editor): the subtitle opens the text editor

### Dictionary sfx_data =  {#var-sfx-data}

*No description yet.*

### Dictionary expanded_categories =  {#var-expanded-categories}

*No description yet.*

### String selected_sfx_category = "" {#var-selected-sfx-category}

*No description yet.*

### String selected_sfx_type = "" {#var-selected-sfx-type}

*No description yet.*

### String selected_sfx_name = "" {#var-selected-sfx-name}

*No description yet.*

### String selected_sfx_path = "" {#var-selected-sfx-path}

*No description yet.*

### AudioStreamPlayer audio_player {#var-audio-player}

*No description yet.*

### AudioStream current_audio_stream {#var-current-audio-stream}

*No description yet.*

### bool is_seeking = false {#var-is-seeking}

*No description yet.*

### Timer update_timer {#var-update-timer}

*No description yet.*

### FileDialog file_dialog {#var-file-dialog}

*No description yet.*

### Dictionary current_import_context =  # Store import context to avoid lambda scope issues {#var-current-import-context}

*No description yet.*

### VBoxContainer variation_box = null {#var-variation-box}

The panel of the selected list's sound variation (built in code, under the category)

### Label variation_title = null {#var-variation-title}

*No description yet.*

### RandomStyleField variation_field = null {#var-variation-field}

*No description yet.*

### String variation_key = "" {#var-variation-key}

The list whose setting the field shows ("sfx/impact/sword", "footsteps/humanoid/stone", "voices/humanoid/male_01"; "" = none) and its kind

### String variation_kind = "" {#var-variation-kind}

*No description yet.*

### HBoxContainer stale_box = null {#var-stale-box}

The warning about settings whose folder is gone, with the button that forgets them

### Label stale_label = null {#var-stale-label}

*No description yet.*

## Method descriptions

### Dictionary variation_list_of( metadata: Dictionary ) {#method-variation-list-of}

The list of a tree item: &#123;"key", "kind"&#125; (&#123;&#125; for an item that is no list or is never varied: music, ambience, dialogue)

### void show_variation( list: Dictionary ) {#method-show-variation}

Shows the setting of a list (&#123;"key", "kind"&#125;; &#123;&#125; hides the panel)

### void refresh_stale_warning() {#method-refresh-stale-warning}

Shows the warning when settings name folders that are gone

### void forget_stale_variations() {#method-forget-stale-variations}

Takes away the settings whose folder is gone

### Array[String] voice_line_warnings( character: String, line: String, code: String ) {#method-voice-line-warnings}

The warnings of a voice line in a language, as lines of text (empty when all is well): no recording, a recording much longer or shorter than the default, folders that are not languages of the game, files of a language that have no default

### void set_subtitle( character: String, line: String, code: String, text: String ) {#method-set-subtitle}

Sets the subtitle of a voice line: in the source language it is stored with the voice lines, in another language it is the translation in the tables.

### Error import_language_recording( source_path: String, character: String, line: String, code: String ) {#method-import-language-recording}

Copies a recording into the folder of a language of a voice line, under the name of the line ("voicelines/&lt;character&gt;/&lt;language&gt;/&lt;line&gt;.&lt;extension&gt;"). Returns OK or the error.

