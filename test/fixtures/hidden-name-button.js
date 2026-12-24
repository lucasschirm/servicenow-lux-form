import {AIUXElement} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {html} from 'lit';
import {customElement} from 'lit/decorators.js';

// Invented component whose button loses its only name because of a class:
// an accessibility check without the stylesheet cannot see it.
@customElement('x-luxform-test-hidden-name-button')
export default class HiddenNameButton extends AIUXElement {
  render() {
    return html`<button type="button">
      <span class="hidden">${i18n.getMessage('Save')}</span>
    </button>`;
  }
}
