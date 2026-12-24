import {AIUXElement, decorators} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {html, isServer} from 'lit';
import {customElement} from 'lit/decorators.js';

const {global} = decorators;

// The host needs one page of its own: a build without any page emits no
// experience record. The form itself is the /form page, which the LitJS Now
// Form extension adds. This page is private to the host's experience.
@customElement('sn-lux-form-about-page')
@global(false)
export default class AboutPage extends AIUXElement {
  firstUpdated() {
    if (!isServer) {
      document.title = i18n.getMessage('Lux Form');
    }
  }

  render() {
    return html`
      <section class="p-6">
        <h1 class="text-2xl font-bold">${i18n.getMessage('Lux Form')}</h1>
        <p>
          ${i18n.getMessage(
            'Record forms open at the form page, with the table and record in the address.'
          )}
        </p>
      </section>
    `;
  }
}
