(function () {

  browser.runtime.onMessage.addListener((message) => {
    // search on new tab
    browser.search.query({
      text: message.text,
      disposition: "NEW_TAB",
    });
  });

})();
