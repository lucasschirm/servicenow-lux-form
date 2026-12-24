# What the packaged record engine returns

**Result: go.** The packaged engine (`@servicenow/aiux` 23.41.7) loads and saves in local preview.

Measured on 2026-12-24 with `pnpm dev`, on the `incident` table, on a record created for the purpose, using the page at `/aiux/luxform/form`. Two temporary instance scripts were added for the failing cases and removed afterwards, both limited to records whose short description starts with a marker:

- an `onSubmit` client script that returns `false` and adds no message;
- a `before` insert and update business rule that adds an error message and aborts the action.

## Summary

| Case | Request | Status | What the form shows | Edits stay | Counts as changed |
| ---- | ------- | ------ | ------------------- | ---------- | ----------------- |
| Load | `POST /api/now/graphql` | 200 | The record, or an empty new record | — | No |
| Create | `POST /api/now/ui/ui_action/<action>` | 201 | The saved values, no message. Stays on the new-record address | Saved | No |
| Update | same | 201 | The record, reloaded in place, no message | Saved | No |
| Save aborted by `onSubmit`, insert and update | none | — | Nothing new, no message | Yes | Yes |
| Save rejected by the server, insert and update | `POST /api/now/ui/ui_action/<action>` | 400 | Nothing new, **no visible message** | Yes | Yes |

The server was checked after each case: an aborted or rejected insert created no record, and an aborted or rejected update left the record and its modification count as they were.

"Counts as changed" is the form API's `isDirty()`. While it is true, each edited field has a marker next to its label.

## The save request

Create and update use the same endpoint, `POST /api/now/ui/ui_action/<sys_id of the UI action>`. There is no separate insert or update endpoint.

- Query: `sysparm_table`, and `sysparm_sys_id`, which is `-1` for a new record.
- Body keys: `encodedRecord` (the server's encoded form of the record as loaded), `fields` (the current field values), `virtualUri` (the classic address the save stands for), `useStack`.

An `onSubmit` script that returns `false` stops the save in the browser: no request is sent.

## Response to a successful save

| Key | Meaning |
| --- | ------- |
| `result.operation` | `insert` or `update` |
| `result.record.table` | Table of the saved record |
| `result.record.sys_id` | ID of the saved record; for an insert, the new one |
| `session.notifications` | Session messages, `{type, text}`. Empty here |

Neither save returned `result.redirect`.

## Response to a rejected save

| Key | Meaning |
| --- | ------- |
| `result.status` | `failure` |
| `result.error.type` | `ui_action_aborted` |
| `result.error.message` | A generic platform text that says the insert or update was refused. It does not say why |
| `result.error.detail` | A string |
| `result.fieldMessages` | Messages for single fields. Empty here |
| `session.notifications` | The business rule's own message, with type `error` |

There is no `result.operation` or `result.record`.

## Response to a load

`data.GlideViewQuery_Query.uiView` has `view`, `viewLabel`, `urlViewOverride`, `availableViews` and `glideLayoutItem`. Everything about the record is under `glideLayoutItem._query`:

| Key | Holds |
| --- | ----- |
| `GlideLayout_Query.formLayout` | Table, record ID and access flags; `sectionLayout`; `recordValues` (`name`, `value`, `displayValue`, `valuesList`); `fieldStates` (`name`, `hidden`, `mandatory`, `readonly`); `encodedRecord`; `recordMetadata.modCount`; form and field messages, styles, formatters, annotations and element data |
| `GlideClientScriptingEnvironment_Query` | Script globals; client scripts grouped as `onLoad`, `onChange`, `onSubmit`, with their messages; UI policies |
| `GlideLitActions_Query.getFormActions` | The form's UI actions |
| `GlideDataLookupQuery_Query` | Data lookup definitions |
| `GlideFieldValidator_Query` | Field validation scripts |
| `GlideAttachmentQuery_Query` | Attachments and attachment settings |
| `GlideFormContextMenuAccessQuery_Query` | Which context menu entries the user may use |
| `GlideLayoutDomain_Query` | `user` and `session` |

## What later work has to handle

1. **A rejected save shows nothing.** The engine publishes both texts as page alerts (`PageAlertService`, an `add-page-alert` event on `document`). The host's default layout has no element that renders page alerts, and the form's own message list stays empty, so `<aiux-record-form-messages>` shows nothing either.
2. **After a create the form stays where it was.** The engine asks the page to open the new record through the provider's `onOpenRecord` property. The page does not set it, so the address still has `sys_id=-1`. Pressing Submit again from there was not tried.
3. **No leave-page warning.** Closing the tab with an unsaved edit did not prompt.
4. **A stale empty state.** The server render of `<aiux-record-form>` says "No form data available". That box stays above the loaded form, with a hydration mismatch on every load.

## Not measured

- A rejection by a data policy, and a response with field messages.
- A response with a redirect.
- UI actions other than Submit and Update.
- A deployed page: everything here is local preview.
