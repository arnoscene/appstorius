# Strudel MCP Server

An MCP (Model Context Protocol) server that allows Claude Code to control [Strudel](https://strudel.cc/), a live coding environment for music, through browser automation via Playwright.

## Features

- Launch and control Strudel in a real browser window on your Mac
- Write and execute Strudel/Tidal patterns through Claude Code
- Play, stop, and silence audio
- Take screenshots of the Strudel interface
- Load built-in Strudel examples

## Prerequisites

- Node.js 18 or higher
- macOS (for browser window display)
- Playwright with Chromium browser

## Installation

1. Navigate to the strudel-mcp-server directory:
   ```bash
   cd strudel-mcp-server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright Chromium browser:
   ```bash
   npm run install-browser
   ```

## Configuration for Claude Code

Add the following to your Claude Code MCP configuration file (`~/.claude/claude_desktop_config.json` or your project's `.mcp.json`):

```json
{
  "mcpServers": {
    "strudel": {
      "command": "node",
      "args": ["/absolute/path/to/strudel-mcp-server/src/index.js"],
      "env": {}
    }
  }
}
```

Replace `/absolute/path/to/` with the actual path to this directory.

### Alternative: Project-level configuration

Create a `.mcp.json` file in your project root:

```json
{
  "mcpServers": {
    "strudel": {
      "command": "node",
      "args": ["./strudel-mcp-server/src/index.js"]
    }
  }
}
```

## Available Tools

### `launch_strudel`
Launch a browser window with the Strudel live coding environment. Must be called before any other Strudel commands.

### `strudel_code`
Write Strudel pattern code to the editor. This replaces the current code but does not automatically play it.

**Parameters:**
- `code` (string, required): Strudel pattern code to insert

**Example:**
```javascript
sound("bd sd hh sd").slow(2)
```

### `play_strudel`
Execute the current code and start playback (Ctrl+Enter).

### `stop_strudel`
Stop the current playback (Ctrl+Period).

### `hush_strudel`
Silence all sounds immediately by executing `hush()`.

### `strudel_status`
Get the current status including browser state, playback state, and current code.

### `strudel_screenshot`
Take a screenshot of the Strudel browser window.

### `load_strudel_example`
Load a built-in Strudel example by name.

**Parameters:**
- `example` (string, required): Example name (e.g., "firstSteps", "whirl", "swimming")

### `close_strudel`
Close the browser window and clean up resources.

## Usage Examples

Once configured, you can ask Claude Code to:

1. **Start Strudel:**
   "Launch Strudel for me"

2. **Create a beat:**
   "Write a four-on-the-floor drum pattern in Strudel"

3. **Play music:**
   "Play the current Strudel pattern"

4. **Experiment:**
   "Create an evolving ambient soundscape with Strudel using euclidean rhythms"

5. **Stop:**
   "Stop the Strudel playback" or "Hush Strudel"

## Strudel Pattern Reference

### Basic Patterns
```javascript
// Simple drum pattern
sound("bd sd hh sd")

// With subdivisions
sound("bd [sd sd] hh [~ sd]")

// Multiple tracks
sound("bd*4, ~ sd ~ sd, hh*8")
```

### Effects
```javascript
sound("bd sd hh sd")
  .lpf(800)      // Low pass filter
  .room(0.5)    // Reverb
  .delay(0.25)  // Delay
```

### Melodic Patterns
```javascript
note("c3 e3 g3 b3").sound("piano")

note("<c3 e3 g3>".scale("C:minor"))
  .sound("sawtooth")
```

### Transformations
```javascript
sound("bd sd")
  .slow(2)      // Half speed
  .fast(2)      // Double speed
  .rev()        // Reverse
  .every(4, x => x.fast(2))  // Every 4 cycles, double speed
```

## Troubleshooting

### Browser doesn't launch
- Ensure Playwright Chromium is installed: `npm run install-browser`
- Check that you have display access (required for non-headless mode)

### Audio doesn't play
- Browser autoplay policies may require user interaction
- Try clicking in the browser window first, then play

### MCP connection issues
- Verify the path in your config is absolute and correct
- Check Claude Code logs for MCP server errors
- Ensure Node.js 18+ is installed

## License

MIT
