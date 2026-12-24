import '@servicenow/aiux/aiux-components-record';

import {AIUXElement, decorators} from '@servicenow/aiux/aiux-components-core';
import {i18n} from '@servicenow/aiux/aiux-services';
import {html, isServer} from 'lit';
import {customElement} from 'lit/decorators.js';

const {order} = decorators;

// Proof that the packaged engine works here: /aiux/luxform/form renders the
// platform's own record components for the record named in the query.
@customElement('x-luxform-form-page')
@order(100)
export default class FormPage extends AIUXElement {
  static loader(ctx) {
    const {table = '', sys_id: sysId = '-1', view = 'default'} = ctx.query ?? {};
    return {table, sysId, view};
  }

  firstUpdated() {
    if (!isServer) {
      document.title = i18n.getMessage('Record form');
    }
  }

  render() {
    const {table, sysId, view} = this.loaderData ?? {};
    return html`
      <h1 class="sr-only">${i18n.getMessage('Record form')}</h1>
      ${table
        ? html`<aiux-record-provider
            table=${table}
            .sysId=${sysId}
            view=${view}
          >
            <aiux-record-form-messages></aiux-record-form-messages>
            <aiux-record-actions></aiux-record-actions>
            <aiux-record-form hide-form-messages></aiux-record-form>
          </aiux-record-provider>`
        : html`<p>
            ${i18n.getMessage(
              'Name a table in the address, for example ?table=incident.'
            )}
          </p>`}
    `;
  }
}
