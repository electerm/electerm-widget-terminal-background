# Terminal Background Color

English | [简体中文](README_CN.md)

Keep a light Electerm interface and give your terminals a black background, or pick any other color. The widget applies to all terminal panes, including those already open. It keeps your chosen background when you switch themes and leaves the text colors and saved themes unchanged.

## Install

Use an Electerm build that supports `electerm.onThemeApply` and the `color` widget setting. Both DOM and WebGL renderers are supported.

Open **Settings → Widgets → Import** and paste the repository name.

```text
electerm/electerm-widget-terminal-background
```

You can also use **Import folder** to select a local clone. On first import the widget starts immediately with black (`#000000`) and enables **Start with Electerm**.

## Change the color

1. Open **Settings → Widgets → Running instances** and stop **Terminal Background Color**.
2. Select **Terminal Background Color** in the widget list and choose a **Background color**. Pick a color that contrasts with your terminal text.
3. Click **Start**. Electerm remembers your choice.

Stopping the widget restores the current theme’s background immediately. To keep it off after a restart, disable auto-run under **Running instances** before stopping it.

## Development

[theme.js](theme.js) returns only `themeConfig.background` from the theme hook. Electerm applies the override while the widget runs. Run `npm test` with Node.js 24 to check the manifest, translations and hook behavior. No dependency installation is needed.
