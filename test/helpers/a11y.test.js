import {html, render} from 'lit';
import {afterEach, expect, test} from 'vitest';

import '../fixtures/hidden-name-button.js';
import '../fixtures/sample-field.js';
import {expectAccessible} from './a11y.js';

let container;

function mount(template) {
  container = document.createElement('div');
  document.body.append(container);
  render(template, container);
  return container.firstElementChild;
}

afterEach(() => container?.remove());

test('a sample component renders and passes the accessibility check', async () => {
  const element = mount(
    html`<x-luxform-test-sample-field></x-luxform-test-sample-field>`
  );
  await element.updateComplete;

  expect(element.shadowRoot.querySelector('label').textContent).toBe(
    'Sample field'
  );
  await expectAccessible(element);
});

test('a property change re-renders the sample component', async () => {
  const element = mount(
    html`<x-luxform-test-sample-field></x-luxform-test-sample-field>`
  );
  await element.updateComplete;

  element.value = 'changed';
  await element.updateComplete;

  expect(element.shadowRoot.querySelector('input').value).toBe('changed');
});

test('fails on an input without a label', async () => {
  const element = mount(html`<div></div>`);
  element.innerHTML = '<input type="text" />';

  await expect(expectAccessible(element)).rejects.toThrow(/label/);
});

test('fails on an unlabelled input inside a shadow root', async () => {
  const element = mount(html`<div></div>`);
  element.attachShadow({mode: 'open'}).innerHTML = '<input type="text" />';

  await expect(expectAccessible(element)).rejects.toThrow(/label/);
});

test('fails on a name that a Tailwind class hides', async () => {
  const element = mount(
    html`<x-luxform-test-hidden-name-button></x-luxform-test-hidden-name-button>`
  );
  await element.updateComplete;

  await expect(expectAccessible(element)).rejects.toThrow(/button-name/);
});

test('refuses an element that is not in the document', async () => {
  const detached = document.createElement('div');

  await expect(expectAccessible(detached)).rejects.toThrow(/in the document/);
});
