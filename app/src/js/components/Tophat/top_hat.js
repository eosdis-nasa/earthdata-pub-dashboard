import { useEffect } from "react";
import React from "react";
import { ensureFeedbackScrollIntoView } from "../../utils/feedback";

function sizeImage (img) {
  if (img.hasAttribute("width") && img.hasAttribute("height")) return;
  const apply = () => {
    if (!img.naturalWidth || !img.naturalHeight) return;
    img.setAttribute("width", String(img.naturalWidth));
    img.setAttribute("height", String(img.naturalHeight));
  };
  if (img.complete) {
    apply();
  } else if (!img.dataset.edpubSizePending) {
    img.dataset.edpubSizePending = "true";
    img.addEventListener("load", apply, { once: true });
  }
}

// The FBM script injects #feedback-icon without width/height, which makes the layout shift as it loads.
function sizeFeedbackIcon () {
  const icon = document.getElementById("feedback-icon");
  if (icon && icon.tagName === "IMG") sizeImage(icon);
}

function nameTophatLinks () {
  sizeFeedbackIcon();
  const root = document.getElementById("earthdata-tophat2");
  if (!root) return;
  const names = [
    ["#th-help-link", "Help"],
    [".th-status-link", "Site status"],
    ["#th-fbm-link", "Feedback"]
  ];
  names.forEach(([selector, name]) => {
    root.querySelectorAll(selector).forEach((link) => {
      if (link.tagName !== "A") return;
      if (!link.getAttribute("aria-label")) link.setAttribute("aria-label", name);
    });
  });
}

const Tophat2 = () => {
  useEffect(() => {
    nameTophatLinks();
    const observer = new MutationObserver(nameTophatLinks);
    observer.observe(document.body, { childList: true, subtree: true });
    const timer = window.setInterval(nameTophatLinks, 1000);

    if (!document.getElementById("feedback-script")) {
        const fbmScript = document.createElement("script");
        fbmScript.src = "https://fbm.earthdata.nasa.gov/for/EDPub/feedback.js";
        fbmScript.id = "feedback-script";
        fbmScript.async = true;
        document.body.appendChild(fbmScript);
  
        fbmScript.onload = () => {
          if (window.feedback) {
            window.feedback.init();
            ensureFeedbackScrollIntoView();
          }
        };
      } else if (window.feedback) {
        ensureFeedbackScrollIntoView();
      }
      
    // Check if the script is already present
    if (!document.getElementById("earthdata-tophat-script")) {
      const script = document.createElement("script");
      script.src = "https://cdn.earthdata.nasa.gov/tophat2/tophat2.js";
      script.id = "earthdata-tophat-script";
      script.async = true;

      // Set configuration attributes
      script.setAttribute("data-show-fbm", "true"); // Enable Feedback Module
      script.setAttribute("data-fbm-subject-line", "Help with my app"); // Custom subject
      script.setAttribute("data-show-status", "true"); // Enable Status App
      script.setAttribute("data-status-polling-interval", "10"); // Poll every 10 minutes
      script.setAttribute("data-use-fontawesome", "false"); // Disable FontAwesome (if conflicts occur)

      document.body.appendChild(script);
    }

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  return <div id="earthdata-tophat2" role="region" aria-label="NASA Earthdata"></div>;
};

export default Tophat2;
