<!-- generated from the code comments by scripts/scan-classes.mjs: change the comments in the code, not this page -->

# ConversationMemory

**Inherits:** [RefCounted](https://docs.godotengine.org/en/stable/classes/class_refcounted.html)

What a conversation remembers between talks (G8 of the multiplayer plan): which responses are switched on or off, which were chosen, and the chat it starts from next time. It is apart from the talk that runs now (ConversationInstance: the chat on screen, the one who speaks, a quest being handed in), so a game can give each story its own memory (a server game, where each character has its story) by handing the instance another ConversationMemory. Saved with the conversation, as before

## Variables

| | | |
|---|---|---|
| `Dictionary` | [response_states](#var-response-states) | `{}` |
| `Dictionary` | [response_history](#var-response-history) | `{}` |
| `int` | [starting_chat_override](#var-starting-chat-override) | `0` |

## Methods

| | |
|---|---|
| `void` | [clear](#method-clear)() |

## Variable descriptions

### Dictionary response_states =  {#var-response-states}

Response id -&gt; on (true) or off (false); a response not here is on

### Dictionary response_history =  {#var-response-history}

Response id -&gt; true: the responses that were chosen

### int starting_chat_override = 0 {#var-starting-chat-override}

The chat the next talk starts from (0 = the start entries decide)

## Method descriptions

### void clear() {#method-clear}

Forgets everything (every response on, nothing chosen, the start entries decide)

