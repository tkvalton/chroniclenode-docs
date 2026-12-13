<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ImportAudioRule

**Inherits:** [Resource](https://docs.godotengine.org/en/stable/classes/class_resource.html)

How an Import profile (ImportProfile) imports one kind of sound: music, ambience, voice, sound effects or interface sounds. Godot's WAV importer can compress a WAV (IMA-ADPCM or QOA), make it mono and lower its sample rate; Ogg Vorbis and MP3 imports have no size option at all. So a WAV the rule wants as Ogg Vorbis is never converted: the preview lists it as a recommendation (convert it to Ogg outside Godot) with an estimated saving, and its import is left as it is. See docs: Assets &gt; Build Size &gt; Import profiles.

## Properties

| | | |
|---|---|---|
| `String` | [kind](#prop-kind) | `""` |
| `bool` | [skip](#prop-skip) | `false` |
| `WavCompress` | [compress](#prop-compress) | `WavCompress.KEEP` |
| `float` | [compress_shorter_than](#prop-compress-shorter-than) | `0.0` |
| `bool` | [force_mono](#prop-force-mono) | `false` |
| `int` | [max_rate_hz](#prop-max-rate-hz) | `0` |
| `float` | [vorbis_from_seconds](#prop-vorbis-from-seconds) | `-1.0` |

## Methods

| | |
|---|---|
| `ImportAudioRule` | [make](#method-make)( `p_kind: String, p_compress: WavCompress, p_mono: bool = false, p_max_rate: int = 0, p_vorbis_from: float = -1.0, p_shorter_than: float = 0.0` ) *static* |
| `bool` | [wants_vorbis](#method-wants-vorbis)( `seconds: float` ) |
| `String` | [describe](#method-describe)() |

## Enumerations

### enum WavCompress {#enum-wavcompress}

The compression of Godot's WAV importer (compress/mode): Keep = leave it as it is

- **KEEP** = `-1`
- **DISABLED** = `0`
- **IMA_ADPCM** = `1`
- **QOA** = `2`

## Property descriptions

### String kind = "" {#prop-kind}

The kind of sound (ImportProfile.AUDIO_KINDS: music, ambience, voice, sfx, ui)

### bool skip = false {#prop-skip}

Leave the sounds of this kind alone

### WavCompress compress = WavCompress.KEEP {#prop-compress}

The compression a WAV gets. QOA is about 5 times smaller than uncompressed, with a little more work when it plays; IMA-ADPCM 4 times

### float compress_shorter_than = 0.0 {#prop-compress-shorter-than}

Compress only WAVs shorter than this (seconds; 0 = any length). The Safe profile compresses only short sounds

### bool force_mono = false {#prop-force-mono}

Force mono: half the size. A positional (3D) sound is mixed down to mono by the engine anyway

### int max_rate_hz = 0 {#prop-max-rate-hz}

The highest sample rate (Hz; 0 = keep): a WAV above it is resampled when imported (32 000 is plenty for speech)

### float vorbis_from_seconds = -1.0 {#prop-vorbis-from-seconds}

A WAV this long or longer should be Ogg Vorbis (seconds; -1 = never, 0 = always): it is listed as a recommendation and its import is left alone (Godot cannot turn a WAV into Ogg)

## Method descriptions

### ImportAudioRule make( p_kind: String, p_compress: WavCompress, p_mono: bool = false, p_max_rate: int = 0, p_vorbis_from: float = -1.0, p_shorter_than: float = 0.0 ) {#method-make}

*No description yet.*

### bool wants_vorbis( seconds: float ) {#method-wants-vorbis}

Does this rule want a WAV of this length as Ogg Vorbis?

### String describe() {#method-describe}

The rule in a few words (the profile editor and the docs)

