// Training Skipper Background Service Worker
// This service worker can be used for background tasks if needed in the future

chrome.runtime.onInstalled.addListener(() => {
  console.log("Training Skipper extension installed");
});
