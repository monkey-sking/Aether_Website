This guide answers one question: when you open Aether for the first time, how do you get it working as fast as possible?

## What Aether Does

Aether has three core layers:

- `Voice Input`: turns speech into text in the focused field
- `Voice Control`: turns speech into clicks, scrolls, drags, and other desktop actions
- `Head Pointer`: moves the cursor using head posture from compatible headphones

For your first setup, follow this exact order:

1. Complete required macOS permissions first
2. Try `Voice Input` first
3. Then try `Voice Control`
4. Enable `Head Pointer` last

## Before You Start

Make sure that:

- Aether is installed in `/Applications/Aether.app`
- `Accessibility`, `Microphone`, and `Speech Recognition` permissions are granted
- If you plan to use head tracking, compatible headphones are connected to this Mac

After launching the app, check `Readiness` at the top of the `Overview` page. It shows directly whether you are missing a permission, a microphone device, or another prerequisite.

## First-Time Setup

### 1. Complete Readiness Checks

On the `Overview` page, confirm all four items are ready:

- `Accessibility`
- `Microphone`
- `Speech Recognition`
- At least one available microphone device

If any item is not ready yet, click the button right next to it to fix it.

### 2. Pick a Trigger Mode

Under `Voice Basics` on the `Overview` page, there are three activation modes:

- `Push-to-Talk`: the most reliable option and best for getting started.
- `Wake Word`: say the wake word first, then keep speaking.
- `Hands-Free`: stays listening continuously—most convenient, but depends more on a quiet room.

If you are unsure, start with `Push-to-Talk`.

### 3. Test Voice Input First

Hold off on voice commands for a moment. First confirm one thing: when you speak, does text appear reliably in an input field?

Quickest test:

1. Open any text field
2. Trigger voice input with your chosen mode
3. Speak a short sentence

Once dictation works reliably, move on to voice control.

### 4. Try Voice Control Next

Voice control helps perform actions when using your hands is inconvenient. Start with simple actions:

| Action | Example |
| :--- | :--- |
| Click | `click` / `点击` |
| Double Click | `double click` / `双击` |
| Right Click | `right click` / `右键` |
| Scroll Up | `scroll up` / `向上` |
| Scroll Down | `scroll down` / `向下` |
| Start Drag | `drag` / `拖` |
| Drop | `drop` / `放` |
| Undo | `undo` / `撤销` |
| Recenter | `recenter` / `校准` |

To see what else the current app supports, open:

- The `App Shortcuts` page
- The `Shortcuts Panel` from the menu bar

### 5. Enable Head Pointer Last

Head Pointer is best enabled last because it is more sensitive to posture, headphones, and your seating setup.

Basic steps:

1. Connect compatible headphones
2. Turn on `Head Pointer` on the `Overview` page
3. Turn on `Show Posture Guide` if helpful

If the cursor drifts to one side, or if you change seating posture or screen position, trigger `Recenter` again.

If Head Pointer is enabled but does not move, check:

- Whether the headphones are actually connected to this Mac
- Whether the headphones support head tracking
- Whether `Accessibility` permission is granted

## Commonly Used Pages

### `Voice Lexicon`

Use this page to customize:

- Wake words
- Command prefixes
- Dictation prefixes
- Command phrasing per language

If you frequently say a phrase that Aether misses, adjust it here first.

### `App Shortcuts`

Shows the shortcuts and common controls detected for the active frontmost app. Browsers, editors, terminals, and native macOS apps with complete menu structures usually work best.

### `Voice Stats`

Displays history and statistics for voice input and voice control. You do not need to open it every day—it is most useful when diagnosing why recognition failed.

### `Head Gestures`

For users already comfortable with Head Pointer: adjust hot zones, nod/shake actions, and inspect debugging history.

### `About`

Handles activation, trial status, device management, update channel switching, and manual update checks. If you are looking for update controls, check here first.

## Everyday Tips

- Start with `Push-to-Talk` on day one
- Get `Voice Input` feeling natural before adding `Voice Control`
- `Hands-Free` is easiest in quiet rooms
- Tune `Voice Lexicon` whenever a command feels awkward
- Use Head Pointer when your posture is steady and your hands are occupied

## Troubleshooting

### 1. I flipped the toggle, but nothing happens

Return to `Overview` and check `Readiness`. The most common causes are missing `Accessibility`, `Microphone`, or `Speech Recognition` permissions, or no active microphone.

### 2. Menu bar looks fine, but the main window says permissions are missing

Confirm you are launching Aether from `/Applications/Aether.app`. If it still mismatches, quit Aether completely, reopen it, and re-check `Overview`.

### 3. Speech does not type any text

Check that `Voice Input` is enabled, a text input field is focused, the right microphone is selected, and—if using `Push-to-Talk`—that you hold the shortcut while speaking.

### 4. Speech is heard, but commands do not execute

Check that `Voice Control` is enabled, the current context is not dictation-only, and the spoken command exists in `Voice Lexicon` or `App Shortcuts`.

### 5. Head Pointer does not move

Check headphone connection, verify `Head Pointer` is enabled, run `Recenter`, and confirm `Accessibility` permission is granted.

## Final Note

For most users, this guide and the `Overview` page cover everything needed to get started. If you still run into trouble, collect what happened, any on-screen notice, and your macOS version before contacting support.
