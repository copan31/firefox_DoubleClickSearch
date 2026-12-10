# firefox_DoubleClickSearch

Search selected text in a new tab with Firefox's default search engine.

この掲載は、作者（GitHub: copan31）が旧 AMO アカウントにアクセスできなくなったため、同じ作者が新しいアカウントから再公開した後継です。

This is the successor listing, re-published by the same author (GitHub: copan31), because the old AMO account became inaccessible.

Firefox Add-ons: https://addons.mozilla.org/ja/firefox/addon/doubleclicksearch-copan31/

## Usage

1. Select text by dragging, or select text inside a text field.
2. Right double-click.
3. A new tab opens with the search.

A single right-click still opens the normal context menu. A right-click immediately after a drag-select does not search.

## Permissions

- `search` — `browser.search.query` runs the selection with the default search engine in a new tab.

The `tabs` permission is not used. Host access is only the content script match `*://*/*`; the background script does not request `host_permissions`.

## Requirements

Manifest V3 event page. Firefox 140 or later (`browser.search.query`). Extension id: `doubleclicksearch@copan31.github.io`.

## Check

```
npx web-ext lint
```
