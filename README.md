# breathe

A box-breathing button for Claude Code. A "Breathe" button sits beside the message box; clicking it (or typing `/breathe`) opens a panel where a pixel crab breathes with you: in 4, hold 4, out 4, hold 4, for 4 rounds.

Draws in the desktop app. The app seats it as a side panel; the expand arrow makes it bigger. The button's position is tuned to one screen: the number to nudge is in `hooks/register.tsx`.

## Install

At the prompt of a terminal session:

```
/plugin install breathe --marketplace Jdsolo123/claude-breathe
```

From a shell:

```
claude plugin install breathe --marketplace Jdsolo123/claude-breathe
```

In the desktop app: click + next to the prompt box, then Plugins, Add marketplace with `Jdsolo123/claude-breathe`, then Add plugin.
