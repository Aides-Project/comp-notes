import {test} from 'node:test'
import assert from 'node:assert/strict'
import {cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import manifest from '../component/component.json' with {type:'json'}
import local from '../component/views/notes.json' with {type:'json'}
import apple from '../component/views/apple-notes.json' with {type:'json'}
import en from '../component/locales/en.json' with {type:'json'}
import zh from '../component/locales/zh-Hans.json' with {type:'json'}
import fixtures from './fixtures/contracts-chat.json' with {type:'json'}

test('Chat presents independent, temporary receipts without actions or cross-source copies', () => {
  assert.equal(manifest.schemaVersion, 1)
  assert.equal(manifest.minAidesVersion, '0.8.3')
  assert.deepEqual(local.chat, [
    {mode:'temporary', connector:'notes', operation:'list', layout:'list', fields:['items.title','items.body']}
  ])
  assert.deepEqual(apple.chat, [
    {mode:'temporary', connector:'apple-notes', operation:'search', layout:'list', fields:['items.title','items.modified']},
    {mode:'temporary', connector:'apple-notes', operation:'get', layout:'text', fields:['title','text']}
  ])
  for (const view of [local, apple]) {
    for (const card of view.chat) {
      const examples = fixtures.filter(f => f.connector === card.connector && f.operation === card.operation)
      const result = examples.find(f => f.expect === 'accept')?.output
      const note = result.items?.[0] ?? result
      assert.ok(card.fields.every(field => Object.hasOwn(note, field.split('.').at(-1))))
      assert.ok(examples.some(f => f.expect === 'deny'))
      if (card.layout === 'list') assert.ok(examples.some(f => f.expect === 'accept' && f.output.items.length === 0))
    }
  }
  assert.deepEqual(apple.dataSources, [])
  assert.equal(local.actions.find(a => a.id === 'add').input.records[0].body, '$state.new-body')
})

test('Both sources, their empty states and the selected text have distinct bilingual labels', () => {
  for (const dict of [en, zh]) {
    const resolve = key => dict[key.replace(/^@l10n:/, '')]
    for (const page of [local, apple]) {
      assert.ok(resolve(page.title))
      assert.ok(resolve(page.emptyState))
      assert.ok(resolve(page.errorState))
      assert.equal(resolve(page.title), dict['connector.' + page.chat[0].connector + '.name'])
    }
    assert.notEqual(resolve(local.title), resolve(apple.title))
    assert.notEqual(resolve(local.emptyState), resolve(apple.emptyState))
    assert.ok(dict['field.text'] && dict['field.body'] && dict['ui.notes.modified'])
  }
  assert.notEqual(en['field.text'], zh['field.text'])
})

const cli = process.env.AIDES_COMPONENT_CLI
test('Package validator rejects unauthorized card fields, actions and obsolete host bounds', {skip:!cli}, t => {
  const root = mkdtempSync(join(tmpdir(), 'notes-card-'))
  t.after(() => rmSync(root, {recursive:true, force:true}))
  const folder = join(root, 'component')
  cpSync(new URL('../component', import.meta.url), folder, {recursive:true})
  const validate = () => {
    const result = spawnSync(process.execPath, [cli, 'validate', folder, '--json'], {encoding:'utf8'})
    assert.ok([0, 1].includes(result.status), result.stderr)
    return JSON.parse(result.stdout || result.stderr)
  }
  assert.equal(validate().ok, true)
  for (const [path, change, code] of [
    ['views/apple-notes.json', p => p.chat[0].fields.push('items.text'), 'chat'],
    ['views/apple-notes.json', p => p.chat[0].operation = 'open', 'dependency'],
    ['views/apple-notes.json', p => p.chat[1].action = 'create', 'chat'],
    ['views/notes.json', p => p.chat[0].fields.push('items.source'), 'chat'],
    ['views/notes.json', p => p.chat[0].action = 'add', 'chat'],
    ['component.json', p => p.minAidesVersion = '0.8.2', 'version']
  ]) {
    const file = join(folder, path)
    const original = readFileSync(file, 'utf8')
    const data = JSON.parse(original)
    change(data)
    writeFileSync(file, JSON.stringify(data))
    const result = validate()
    assert.equal(result.ok, false, path)
    assert.equal(result.code, code, JSON.stringify(result))
    writeFileSync(file, original)
  }
})
