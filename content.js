// ============================================================================
// Training Skipper Content Script
// ============================================================================
// Automatically enables navigation buttons and skips long training content
// ============================================================================

// ============================================================================
// CONFIGURATION - Customize these values for your training platform
// ============================================================================

const CONFIG = {
  // Button selectors - Add/modify selectors to match your training platform's buttons
  // See CUSTOMIZATION.md for detailed instructions on finding the right selectors
  BUTTON_SELECTORS: [
    'input[type="image"][id*="next"]', // Image inputs with "next" in ID
    'input[type="image"][id*="button"]', // Image inputs with "button" in ID
    "input.slide_navigation_image", // Buttons with this specific class
    'input[id="next_button"]', // Button with exact ID "next_button"
    'input[name="next_button"]', // Button with name "next_button"
    'input[onclick*="nextSlide"]', // Buttons calling nextSlide()
    'input[onclick*="next"]', // Buttons with "next" in onclick
    'button[id*="next"]', // Regular button elements with "next"
    'a[id*="next"]', // Link elements with "next"
    // Add your custom selectors here:
    // 'button.your-custom-class',
    // 'input[id="your-button-id"]',
  ],

  // Auto-skip selectors - Buttons to click when auto-skipping content
  AUTO_SKIP_BUTTON_SELECTORS: [
    'input[onclick*="nextSlide"]',
    'input[id*="next"]',
    "input.slide_navigation_image",
    'button[id*="next"]',
    // Add your custom auto-skip buttons here:
  ],

  // Video duration threshold (in seconds) - Videos longer than this will trigger auto-skip
  VIDEO_DURATION_THRESHOLD: 30,

  // Check interval (in milliseconds) - How often to scan for new buttons
  CHECK_INTERVAL: 2000,

  // Mutation observer throttle (in milliseconds) - How often to respond to DOM changes
  OBSERVER_THROTTLE: 500,

  // Maximum console logs - Limits spam in console (set to 0 for no limit)
  MAX_CONSOLE_LOGS: 5,
};

// ============================================================================
// Main Script - You typically don't need to modify code below this line
// ============================================================================

console.log("Training Skipper content script loaded");

let buttonsModified = 0;

// Function to enable and show navigation buttons
function enableNavigationButtons() {
  try {
    // Combined selector for better performance
    const selector = CONFIG.BUTTON_SELECTORS.join(", ");

    const buttons = document.querySelectorAll(selector);

    buttons.forEach((button) => {
      let wasModified = false;

      // Remove disabled attribute if present
      if (button.disabled || button.hasAttribute("disabled")) {
        button.disabled = false;
        button.removeAttribute("disabled");
        wasModified = true;
      }

      // Make button visible if hidden
      const computedStyle = window.getComputedStyle(button);
      if (
        button.style.visibility === "hidden" ||
        button.style.display === "none" ||
        computedStyle.visibility === "hidden" ||
        computedStyle.display === "none"
      ) {
        button.style.visibility = "visible";
        button.style.display = "inline-block";
        wasModified = true;
      }

      if (wasModified) {
        buttonsModified++;
        if (
          CONFIG.MAX_CONSOLE_LOGS === 0 ||
          buttonsModified <= CONFIG.MAX_CONSOLE_LOGS
        ) {
          console.log(
            "✅ Training Skipper: Enabled button",
            button.id || button.name || button.className,
          );
        }
      }
    });
  } catch (error) {
    console.error("Training Skipper: Error enabling buttons", error);
  }
}

// Function to check if button is clickable
function isButtonClickable(button) {
  const isVisible = button.offsetWidth > 0 && button.offsetHeight > 0;
  const isEnabled = !button.disabled && !button.hasAttribute("disabled");
  return isVisible && isEnabled;
}

// Function to auto-skip slides/videos
function autoSkipContent() {
  try {
    // Cache the button query to avoid duplicate DOM searches
    const nextButtonSelector = CONFIG.AUTO_SKIP_BUTTON_SELECTORS.join(", ");

    // Look for video elements that might be playing
    const videos = document.querySelectorAll("video");
    for (const video of videos) {
      if (!video.paused && video.duration > CONFIG.VIDEO_DURATION_THRESHOLD) {
        // If playing and longer than 30 seconds
        const nextButtons = document.querySelectorAll(nextButtonSelector);
        for (const button of nextButtons) {
          if (isButtonClickable(button)) {
            console.log("⏭️ Training Skipper: Auto-clicking to skip video");
            button.click();
            return; // Only click one button and exit
          }
        }
      }
    }

    // Check for other long content indicators
    const longContentIndicators = [
      ".training-video",
      '.slide-content[style*="duration"]',
      '[class*="training"]',
      '[id*="training"]',
    ];

    for (const selector of longContentIndicators) {
      const elements = document.querySelectorAll(selector);
      for (const element of elements) {
        if (element.offsetHeight > 0) {
          const nextButtons = document.querySelectorAll(nextButtonSelector);
          for (const button of nextButtons) {
            if (isButtonClickable(button)) {
              console.log(
                "⏭️ Training Skipper: Auto-clicking to skip training content",
              );
              button.click();
              return; // Only click one button and exit
            }
          }
        }
      }
    }
  } catch (error) {
    console.error("Training Skipper: Error in auto-skip", error);
  }
}

// Run on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", enableNavigationButtons);
} else {
  enableNavigationButtons();
}

// Run periodically to catch dynamically loaded content
setInterval(() => {
  enableNavigationButtons();
  autoSkipContent();
}, CONFIG.CHECK_INTERVAL);

// Throttle function for mutation observer
let observerTimeout;
function throttledUpdate() {
  if (observerTimeout) return;
  observerTimeout = setTimeout(() => {
    enableNavigationButtons();
    observerTimeout = null;
  }, CONFIG.OBSERVER_THROTTLE);
}

// Also run when DOM changes (throttled for performance)
const observer = new MutationObserver(throttledUpdate);

try {
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
} catch (error) {
  console.error("Training Skipper: Could not observe DOM changes", error);
}
