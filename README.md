# firefox_DoubleClickSearch

Search selected text in a new tab with Firefox's default search engine.

## Usage

1. Select text by dragging, or select text inside a text field.
2. Right double-click.
3. A new tab opens with the search.

A single right-click still opens the normal context menu. A right-click immediately after a drag-select does not search.

## Permissions

- `search` — `browser.search.query` runs the selection with the default search engine in a new tab.

The `tabs` permission is not used. Host access is only the content script match `*://*/*`; the background script does not request `host_permissions`.

## Requirements

Manifest V3 event page. Firefox 111 or later (`browser.search.query`). Extension id: `doubleClickSearch@gmail.com`.

Add-on listing: https://addons.mozilla.org/firefox/addon/doubleclicksearch/

## Check

```
npx web-ext lint
```
