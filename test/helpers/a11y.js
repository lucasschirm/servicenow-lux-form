import axe from 'axe-core';

const WCAG_AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/**
 * Fails when axe finds a WCAG 2.2 A or AA violation in the element, its shadow
 * roots included. The element must be in the document.
 *
 * Wait until the control you mean to check exists before calling: this waits
 * for the element's own render only, not for what a child renders later.
 *
 * Limits: a theme's colours live on the instance, so their contrast is not
 * checked, and neither are classes only this app's build adds to the platform
 * sheet (arbitrary values such as `w-[3px]`).
 *
 * @param {Element} element
 * @returns {Promise<void>}
 */
export async function expectAccessible(element) {
  // axe reports no violations for a detached tree, which would pass silently.
  if (!element?.isConnected) {
    throw new Error('expectAccessible needs an element that is in the document');
  }
  await element.updateComplete;

  const {violations} = await axe.run(element, {
    runOnly: {type: 'tag', values: WCAG_AA}
  });
  if (violations.length === 0) return;

  const report = violations.map(({id, help, nodes}) => {
    const targets = nodes.map(node => node.target.flat().join(' ')).join(', ');
    return `${id}: ${help} (${targets})`;
  });
  throw new Error(`Accessibility violations:\n${report.join('\n')}`);
}
