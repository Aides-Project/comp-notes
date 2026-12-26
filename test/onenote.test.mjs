import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read = path => JSON.parse(readFileSync(new URL('../component/' + path,import.meta.url),'utf8'))
const manifest = read('component.json')
const connector = read('connector/onenote.json')
const view = read('views/onenote.json')
const actions = Object.fromEntries(view.actions.map(a => [a.id,a]))
const controls = nodes => nodes.flatMap(node => [node,...controls(node.children ?? [])])

test('Notes 1.3 keeps all bindings separate and every page has source navigation', () => {
  assert.equal(manifest.version,'1.3.0')
  assert.deepEqual(manifest.views.map(v=>v.id),['notes','apple-notes','onenote'])
  for (const item of manifest.views) {
    const page = read(item.entry)
    assert.deepEqual(item.requires,['connector:' + item.id])
    const links = controls(page.layout).filter(n=>n.type==='navigation').map(n=>n.target)
    assert.deepEqual(links,manifest.views.filter(v=>v.id!==item.id).map(v=>v.id))
  }
  assert.deepEqual(read('views/notes.json').layout.at(-1).reference,['title','body','tags'])
  assert.deepEqual(read('views/apple-notes.json').dataSources,[])
})

test('Graph delegates only reviewed page actions without reference, raw URL, HTML or agent access', () => {
  assert.deepEqual(connector.connections,[{id:'onenote',origin:'https://graph.microsoft.com'}])
  assert.deepEqual(view.chat,[{mode:'entry'}])
  assert.ok(controls(view.layout).every(n=>!n.reference && !n.documents))
  assert.deepEqual(view.dataSources.map(s=>s.operation),['browse','pages','read'])
  for (const op of connector.operations) {
    assert.deepEqual(op.availability,['view'])
    assert.deepEqual(op.resources,['notebook'])
    assert.equal(op.execution.profile.id,'onenote')
    assert.equal(op.input.properties.resource.format,'resource')
    assert.equal(op.input.additionalProperties,false)
    assert.equal(op.output.additionalProperties,false)
    assert.deepEqual(op.effects,[({append:'update',replace:'update',create:'create'})[op.id]??'read','outbound'])
    assert.ok(!/url|html|token|secret|attachment|target|header/i.test(JSON.stringify(op.input)))
  }
})

test('Draft approvals use a preceding live read and one exact reviewed change', () => {
  for (const op of ['create','append','replace']) {
    const preview = actions['preview'+op]
    const write = actions[op]
    assert.equal(preview.operation,'preview')
    assert.equal(preview.input.change,op)
    assert.equal(preview.input.version,op==='create'?'$data.pages.version':'$data.read.version')
    assert.equal(write.input.version,'$result.version')
    assert.equal(write.input.review,'$result.review')
    for (const key of ['resource','section','page','title','text','ordinal','previous']) {
      assert.equal(write.input[key],preview.input[key])
    }
    assert.equal(write.input.resource,'$state.resource')
    assert.equal(write.input.section,'$state.section')
  }
  assert.equal(actions.replace.input.previous,'$row.text')
  assert.equal(actions.replace.input.ordinal,'$row.ordinal')
  assert.equal(actions.append.input.page,'$state.page')
})

test('Every OneNote control has an English and Simplified Chinese label', () => {
  for (const language of ['en','zh-Hans']) {
    const labels = read('locales/'+language+'.json')
    for (const [,key] of JSON.stringify(view).matchAll(/@l10n:([a-zA-Z0-9_.-]+)/g)) assert.ok(labels[key],key)
    assert.match(labels['connector.onenote.resourceHint'],/directory/)
  }
})
