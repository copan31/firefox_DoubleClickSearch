(function () {
  var RIGHT_CLICK = 2;
  var DOUBLE_CLICK_MS = 350;
  var lastRightDownAt = 0;
  var gesture = 0;
  // false, "pending" (second right-click, search not sent yet), or "sent".
  var rightDoubleClick = false;

  function selectedText() {
    var selectedString = "";
    var selection = window.getSelection();
    if (selection) {
      selectedString = selection.toString();
    }
    if (selectedString) {
      return selectedString;
    }

    // Inputs and textareas keep their selection on the element.
    var field = document.activeElement;
    if (!field || !field.value || typeof field.selectionStart != "number") {
      return "";
    }
    return field.value.substring(field.selectionStart, field.selectionEnd);
  }

  function clearGesture(generation, delay) {
    setTimeout(function () {
      if (gesture == generation) {
        rightDoubleClick = false;
      }
    }, delay);
  }

  // Arm only on a right-button press. A later left or middle press cancels
  // the pair, so drag-selecting and then right-clicking is not a double-click.
  document.addEventListener("mousedown", function (event) {
    gesture += 1;

    if (event.button != RIGHT_CLICK) {
      lastRightDownAt = 0;
      rightDoubleClick = false;
      return;
    }

    var now = Date.now();
    var isDouble = lastRightDownAt !== 0 && (now - lastRightDownAt) <= DOUBLE_CLICK_MS;
    lastRightDownAt = isDouble ? 0 : now;
    rightDoubleClick = isDouble ? "pending" : false;

    if (isDouble) {
      clearGesture(gesture, 1000);
    }
  }, true);

  // Search once per double right-click. preventDefault runs only on that
  // second click, so a single right-click still opens the context menu.
  // Windows fires contextmenu after mouseup; Linux and macOS fire it on
  // mousedown, before mouseup. Whichever arrives first sends the query.
  function onRightDoubleClick(event) {
    if (event.button != RIGHT_CLICK || !rightDoubleClick) {
      return;
    }

    var selectedString = selectedText();
    if (!selectedString) {
      return;
    }

    event.preventDefault();
    if (rightDoubleClick == "pending") {
      rightDoubleClick = "sent";
      browser.runtime.sendMessage({text: selectedString});
    }

    if (event.type == "mouseup") {
      clearGesture(gesture, 0);
    }
  }

  document.addEventListener("mouseup", onRightDoubleClick, true);
  document.addEventListener("contextmenu", onRightDoubleClick, true);
})();
