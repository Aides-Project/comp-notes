import { test } from 'node:test'
import assert from 'node:assert/strict'
import manifest from '../component/component.json' with {type:'json'}
import apple from '../component/connector/apple-notes.json' with {type:'json'}
import view from '../component/views/apple-notes.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import preview from './apple-preview.json' with {type:'json'}

const actions = Object.fromEntries(view.actions.map(a => [a.id, a.input]))
const controls = list => list.flatMap(control => [control, ...controls(control.children ?? [])])

test('Separate bindings, explicit reads and no saved Apple data or automatic export', () => {
  assert.deepEqual(manifest.views.map(v => v.requires), [['connector:notes'], ['connector:apple-notes'], ['connector:onenote']])
  assert.equal(view.presentationVersion, 4)
  assert.deepEqual(view.dataSources, [])
  assert.deepEqual(preview, {})
  assert.equal(view.refresh, undefined)
  assert.equal(view.configuration, undefined)
  assert.equal(view.layout[0].type, 'binding')
  for (const c of controls(view.layout)) {
    assert.equal(c.reference, undefined)
    assert.equal(c.documents, undefined)
    assert.ok(!['id', 'currentTitle','revision'].includes(c.id))
    if (c.type === 'result') assert.ok(c.fields.every(k => ['title', 'modified', 'readBack'].includes(k)))
  }
})

test('Each action uses only the selected source, row or explicit draft', () => {
  assert.deepEqual(view.actions.map(a => a.operation).sort(), apple.operations.map(o => o.id).sort())
  assert.ok(view.actions.every(a => a.operation === a.id))
  assert.deepEqual(actions.list, {offset:'$state.offset', limit:10})
  assert.deepEqual(actions.search, {...actions.list, query:'$state.query'})
  assert.deepEqual(actions.get, {id:'$state.id'})
  assert.deepEqual(actions.open, {...actions.get, currentTitle:'$state.currentTitle'})
  assert.deepEqual(actions.create, {text:'$state.text'})
  const target = {...actions.open, revision:'$state.revision'}
  assert.deepEqual(actions.update, {...target, text:'$state.text'})
  assert.deepEqual(actions.append, {...target, text:'$state.extra'})
  for (const a of view.actions) {
    for (const value of Object.values(a.input)) {
      if (typeof value === 'string') {
        assert.ok(value.startsWith('$state.'))
        assert.ok(Object.hasOwn(view.state, value.slice(7)))
      }
    }
  }
})

test('English and Simplified Chinese cover the preview and native editing states', () => {
  assert.equal(en['component.description'], manifest.description)
  assert.deepEqual(Object.keys(en).sort(), Object.keys(zh).sort())
  for (const entry of manifest.views) {
    assert.equal(en['view.' + entry.id + '.name'], entry.name)
    assert.notEqual(zh['view.' + entry.id + '.name'], entry.name)
  }
  const keys = [...JSON.stringify(view).matchAll(/@l10n:([.a-zA-Z0-9_-]+)/g)].map(m => m[1])
  for (const k of ['back','cancel','conflict','discard','edit','extra','next','previous','readonly',
                   'refresh','truncated','unknown','draft','current','compare','limit']) keys.push('ui.notes.' + k)
  for (const key of keys) assert.ok(en[key] && zh[key], key)
  // The desktop owns the cross-component selection menu and approval sheet.
  assert.deepEqual(new Set(Object.keys(en).filter(k => k.startsWith('ui.notes.'))),
                   new Set(keys.filter(k => k.startsWith('ui.notes.'))))
})
