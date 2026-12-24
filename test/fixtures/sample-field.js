import {AIUXElement} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {html} from 'lit';
import {customElement, property} from 'lit/decorators.js';

// Invented component that shows the test environment renders what the app
// is built from: an AIUXElement with decorators and translated text.
@customElement('x-luxform-test-sample-field')
export default class SampleField extends AIUXElement {
  @property({type: String, description: i18n.getMessage('Field value')})
  value = '';

  render() {
    return html`
      <label for="sample">${i18n.getMessage('Sample field')}</label>
      <input id="sample" type="text" .value=${this.value} />
    `;
  }
}
