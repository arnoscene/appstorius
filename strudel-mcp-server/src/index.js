#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { chromium } from "playwright";

// Strudel browser controller
class StrudelController {
  constructor() {
    this.browser = null;
    this.page = null;
    this.isPlaying = false;
    this.currentCode = "";
    this.strudelUrl = "https://strudel.cc/";
  }

  async launch() {
    if (this.browser) {
      return { success: true, message: "Browser already running" };
    }

    try {
      // Launch browser with visible window (not headless)
      this.browser = await chromium.launch({
        headless: false,
        args: [
          "--auto-open-devtools-for-tabs=false",
          "--disable-web-security",
          "--autoplay-policy=no-user-gesture-required",
        ],
      });

      const context = await this.browser.newContext({
        permissions: ["clipboard-read", "clipboard-write"],
      });

      this.page = await context.newPage();

      // Navigate to Strudel
      await this.page.goto(this.strudelUrl, { waitUntil: "networkidle" });

      // Wait for the editor to be ready
      await this.page.waitForSelector(".cm-editor", { timeout: 10000 });

      return {
        success: true,
        message: "Strudel launched successfully in browser",
      };
    } catch (error) {
      return { success: false, message: `Failed to launch: ${error.message}` };
    }
  }

  async close() {
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
      this.page = null;
      this.isPlaying = false;
      return { success: true, message: "Browser closed" };
    }
    return { success: false, message: "No browser running" };
  }

  async evaluateCode(code) {
    if (!this.page) {
      return { success: false, message: "Browser not launched. Call launch_strudel first." };
    }

    try {
      // Clear the editor and insert new code
      await this.page.evaluate((newCode) => {
        // Find the CodeMirror editor instance
        const editorElement = document.querySelector(".cm-editor");
        if (editorElement && editorElement.CodeMirror) {
          editorElement.CodeMirror.setValue(newCode);
        } else {
          // For CodeMirror 6, we need a different approach
          const view = window.strudelRepl?.editor;
          if (view) {
            view.dispatch({
              changes: {
                from: 0,
                to: view.state.doc.length,
                insert: newCode,
              },
            });
          }
        }
      }, code);

      // Alternative: Use keyboard shortcuts to select all and paste
      await this.page.click(".cm-editor");
      await this.page.keyboard.press("Meta+a");
      await this.page.keyboard.type(code, { delay: 0 });

      this.currentCode = code;
      return { success: true, message: "Code inserted into editor" };
    } catch (error) {
      return { success: false, message: `Failed to evaluate: ${error.message}` };
    }
  }

  async play() {
    if (!this.page) {
      return { success: false, message: "Browser not launched. Call launch_strudel first." };
    }

    try {
      // Try clicking the play button or using keyboard shortcut
      // Strudel uses Ctrl+Enter or Cmd+Enter to evaluate and play
      await this.page.click(".cm-editor");
      await this.page.keyboard.press("Control+Enter");

      this.isPlaying = true;
      return { success: true, message: "Playback started" };
    } catch (error) {
      return { success: false, message: `Failed to play: ${error.message}` };
    }
  }

  async stop() {
    if (!this.page) {
      return { success: false, message: "Browser not launched. Call launch_strudel first." };
    }

    try {
      // Strudel uses Ctrl+. or Cmd+. to stop
      await this.page.keyboard.press("Control+.");

      this.isPlaying = false;
      return { success: true, message: "Playback stopped" };
    } catch (error) {
      return { success: false, message: `Failed to stop: ${error.message}` };
    }
  }

  async hush() {
    if (!this.page) {
      return { success: false, message: "Browser not launched. Call launch_strudel first." };
    }

    try {
      // Execute hush() to silence all sounds
      await this.evaluateCode("hush()");
      await this.play();

      this.isPlaying = false;
      return { success: true, message: "All sounds silenced" };
    } catch (error) {
      return { success: false, message: `Failed to hush: ${error.message}` };
    }
  }

  async getStatus() {
    return {
      browserRunning: !!this.browser,
      isPlaying: this.isPlaying,
      currentCode: this.currentCode,
      url: this.strudelUrl,
    };
  }

  async screenshot() {
    if (!this.page) {
      return { success: false, message: "Browser not launched" };
    }

    try {
      const buffer = await this.page.screenshot({ encoding: "base64" });
      return { success: true, screenshot: buffer };
    } catch (error) {
      return { success: false, message: `Screenshot failed: ${error.message}` };
    }
  }

  async loadExample(exampleName) {
    if (!this.page) {
      return { success: false, message: "Browser not launched. Call launch_strudel first." };
    }

    try {
      // Navigate to the example
      await this.page.goto(`${this.strudelUrl}?${exampleName}`, {
        waitUntil: "networkidle",
      });
      await this.page.waitForSelector(".cm-editor", { timeout: 10000 });

      return { success: true, message: `Loaded example: ${exampleName}` };
    } catch (error) {
      return { success: false, message: `Failed to load example: ${error.message}` };
    }
  }
}

// Create server and controller instances
const server = new Server(
  {
    name: "strudel-mcp-server",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  }
);

const strudel = new StrudelController();

// Define available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "launch_strudel",
        description:
          "Launch a browser window with Strudel live coding environment. Must be called before any other Strudel commands.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "close_strudel",
        description: "Close the Strudel browser window and clean up resources.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "strudel_code",
        description:
          "Write Strudel/Tidal code to the editor. This replaces the current code in the editor but does not automatically play it. Use play_strudel after to hear the result.",
        inputSchema: {
          type: "object",
          properties: {
            code: {
              type: "string",
              description:
                "Strudel pattern code to evaluate. Example: sound(\"bd sd hh sd\").slow(2)",
            },
          },
          required: ["code"],
        },
      },
      {
        name: "play_strudel",
        description:
          "Execute the current code in the Strudel editor and start playback. Equivalent to pressing Ctrl+Enter.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "stop_strudel",
        description:
          "Stop the current Strudel playback. Equivalent to pressing Ctrl+Period.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "hush_strudel",
        description: "Silence all sounds immediately by executing hush().",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "strudel_status",
        description:
          "Get the current status of the Strudel controller including whether browser is running, playback state, and current code.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "strudel_screenshot",
        description: "Take a screenshot of the current Strudel browser window.",
        inputSchema: {
          type: "object",
          properties: {},
          required: [],
        },
      },
      {
        name: "load_strudel_example",
        description:
          "Load a built-in Strudel example by name. Examples include: firstSteps, whirl, swimming, etc.",
        inputSchema: {
          type: "object",
          properties: {
            example: {
              type: "string",
              description: "Name of the Strudel example to load",
            },
          },
          required: ["example"],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  switch (name) {
    case "launch_strudel": {
      const result = await strudel.launch();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "close_strudel": {
      const result = await strudel.close();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "strudel_code": {
      const result = await strudel.evaluateCode(args.code);
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "play_strudel": {
      const result = await strudel.play();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "stop_strudel": {
      const result = await strudel.stop();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "hush_strudel": {
      const result = await strudel.hush();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "strudel_status": {
      const result = await strudel.getStatus();
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "strudel_screenshot": {
      const result = await strudel.screenshot();
      if (result.success && result.screenshot) {
        return {
          content: [
            {
              type: "image",
              data: result.screenshot,
              mimeType: "image/png",
            },
          ],
        };
      }
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    case "load_strudel_example": {
      const result = await strudel.loadExample(args.example);
      return {
        content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      };
    }

    default:
      return {
        content: [{ type: "text", text: `Unknown tool: ${name}` }],
        isError: true,
      };
  }
});

// Handle resource listing
server.setRequestHandler(ListResourcesRequestSchema, async () => {
  return {
    resources: [
      {
        uri: "strudel://patterns/examples",
        name: "Strudel Pattern Examples",
        description: "Common Strudel pattern examples and templates",
        mimeType: "text/plain",
      },
    ],
  };
});

// Handle resource reading
server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;

  if (uri === "strudel://patterns/examples") {
    const examples = `
# Strudel Pattern Examples

## Basic Drum Pattern
sound("bd sd hh sd")

## Four on the floor
sound("bd*4, ~ sd ~ sd, hh*8")

## Mini-notation
sound("bd [sd sd] hh [~ sd]")

## With effects
sound("bd sd hh sd")
  .lpf(800)
  .room(0.5)

## Euclidean rhythms
sound("bd(3,8), sd(2,8), hh(5,8)")

## Melody
note("c3 e3 g3 b3").sound("piano")

## Arpeggios
note("<c3 e3 g3 b3>/4".scale("C:major"))
  .sound("sawtooth")
  .lpf(1000)

## Polyrhythms
stack(
  sound("bd*4"),
  sound("~ sd").slow(2),
  sound("hh*8")
)

## Random elements
sound("bd sd hh sd")
  .sometimes(x => x.speed(2))

## Gradual changes
sound("bd sd hh sd")
  .lpf(sine.range(200, 2000).slow(8))
`;

    return {
      contents: [
        {
          uri,
          mimeType: "text/plain",
          text: examples,
        },
      ],
    };
  }

  return {
    contents: [
      {
        uri,
        mimeType: "text/plain",
        text: "Resource not found",
      },
    ],
  };
});

// Start the server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Strudel MCP Server running on stdio");
}

main().catch(console.error);
