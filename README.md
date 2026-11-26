# Agentics Foundation mod for Claude

A community look for Claude in the Agentics Foundation colors.

- **Black, dark interface** with the foundation's orange as the core color and cream text.
- **A field of small infinity signs** behind the conversation. Each one floats gently on its own. Move the mouse over them and the signs under the pointer spin and light up, then settle back.
- **A WORKS FOR ME side panel**: big orange letters on black, docked beside the chat. Closed it? Type `/works-for-me` to bring it back.
- **Space sounds**: a thin airy shimmer with faint, distant bell notes in the background, and a sonar ping each time Claude finishes a task.

The full look (colors, moving background, styled messages, sound) shows in the Claude desktop app. The background also shows on mobile, without the mouse effect. In the terminal and code editors the mod shows `∞ WORKS FOR ME` in the status line and the side panel as text.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install agentics-foundation --marketplace bencium/agentics-foundation-mod
```

Answer `y` to add the marketplace, then press Enter to install for your user. The mod turns on right away and in every session after.

From a shell:

```bash
claude plugin install agentics-foundation --marketplace bencium/agentics-foundation-mod
```

In the desktop app: click **+** next to the prompt box, then **Plugins**, **Add marketplace**, enter `bencium/agentics-foundation-mod`, then **Add plugin**.

If the install can't reach GitHub (for example, you have no SSH key set up for GitHub), use the full web address instead:

```bash
claude plugin install agentics-foundation --marketplace https://github.com/bencium/agentics-foundation-mod.git
```

## Using it

- **Sound** plays only after you press the speaker button in the session's title bar. You can turn the background sound off and keep the finish ping.
- **Reduce Motion**: if it is on in your system settings, the background shows still, without the spinning.
- **Start a new session** after installing if the look doesn't appear in a session that was already open.

## Remove it

```bash
claude plugin uninstall agentics-foundation
```

## What's inside

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | Sets the theme, the background and the sound when a session starts |
| `hooks/infinity-field.ts` | Draws the infinity field and its mouse reaction on the graphics card |
| `hooks/scene.ts` | The still background shown where the moving one can't play |
| `hooks/works-for-me.tsx` | The WORKS FOR ME side panel and the `/works-for-me` command |
| `hooks/sound.ts` | The background shimmer and the finish ping |
| `hooks/make-colors.js` | Turns the palette into the app's color names (from Claude's mod kit, unedited) |

Run the checks with `claude plugin validate .` and `claude plugin test .`.
