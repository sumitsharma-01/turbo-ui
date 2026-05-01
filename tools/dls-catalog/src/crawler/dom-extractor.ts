import type { Page } from "playwright";
import type { DomMetadata } from "../types.ts";

/**
 * Extract DOM metadata from the rendered story.
 * Uses a string-based evaluate to avoid esbuild __name helper issues
 * that occur when Playwright serializes compiled TypeScript functions.
 */
export async function extractDomMetadata(page: Page): Promise<DomMetadata> {
  // NOTE: This must be a plain JS string — NOT a TypeScript function —
  // because tsx/esbuild transforms named functions to use a __name helper
  // that isn't available in the browser's evaluate context.
  const result = await page.evaluate(`
    (function() {
      var root = document.querySelector('#storybook-root');
      if (!root) {
        return {
          rootTagName: 'unknown',
          childCount: 0,
          dimensions: { width: 0, height: 0 },
          visibleText: [],
          interactiveElements: [],
          domTreeSummary: '',
          ariaLabels: [],
          dataTestIds: []
        };
      }

      var firstChild = root.firstElementChild;
      var target = firstChild || root;
      var rect = target.getBoundingClientRect();

      // Collect visible text (deduped, non-empty)
      var textSet = [];
      var seen = {};
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var textNode;
      while ((textNode = walker.nextNode())) {
        var text = (textNode.textContent || '').trim();
        if (text && text.length > 0 && text.length < 200 && !seen[text]) {
          seen[text] = true;
          textSet.push(text);
        }
      }

      // Collect interactive elements
      var interactiveSelectors = 'button, a, input, select, textarea, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]';
      var interactiveEls = root.querySelectorAll(interactiveSelectors);
      var interactiveElements = Array.prototype.slice.call(interactiveEls, 0, 20).map(function(el) {
        return {
          tag: el.tagName.toLowerCase(),
          type: el.type || undefined,
          text: (el.textContent || '').trim().slice(0, 50) || undefined,
          ariaLabel: el.getAttribute('aria-label') || undefined
        };
      });

      // Collect aria-labels
      var ariaEls = root.querySelectorAll('[aria-label]');
      var ariaLabels = Array.prototype.slice.call(ariaEls).map(function(el) {
        return el.getAttribute('aria-label');
      }).filter(Boolean);

      // Collect data-testid values
      var testIdEls = root.querySelectorAll('[data-testid]');
      var dataTestIds = Array.prototype.slice.call(testIdEls).map(function(el) {
        return el.getAttribute('data-testid');
      }).filter(Boolean);

      // Build compact DOM tree summary (max depth 4) using explicit recursion
      var summarizeNode = function(node, depth) {
        if (depth > 4) return '';
        var tag = node.tagName.toLowerCase();
        var classes = Array.prototype.slice.call(node.classList, 0, 3).join('.');
        var label = classes ? tag + '.' + classes : tag;

        var children = Array.prototype.slice.call(node.children);
        if (children.length === 0 || depth === 4) return label;

        var childSummaries = children.slice(0, 5).map(function(c) {
          return summarizeNode(c, depth + 1);
        }).filter(Boolean);

        if (children.length > 5) {
          childSummaries.push('...+' + (children.length - 5));
        }

        return label + ' > [' + childSummaries.join(', ') + ']';
      };

      var domTreeSummary = firstChild
        ? summarizeNode(firstChild, 0)
        : summarizeNode(root, 0);

      return {
        rootTagName: (firstChild || root).tagName.toLowerCase(),
        childCount: root.children.length,
        dimensions: {
          width: Math.round(rect.width),
          height: Math.round(rect.height)
        },
        visibleText: textSet.slice(0, 30),
        interactiveElements: interactiveElements,
        domTreeSummary: domTreeSummary.slice(0, 500),
        ariaLabels: ariaLabels.slice(0, 20),
        dataTestIds: dataTestIds.slice(0, 20)
      };
    })()
  `);

  return result as DomMetadata;
}
