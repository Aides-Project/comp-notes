import { test } from 'node:test'
import assert from 'node:assert/strict'
import manifest from '../component/component.json' with {type:'json'}
import apple from '../component/connector/apple-notes.json' with {type:'json'}
import local from '../component/connector/notes.json' with {type:'json'}

const operations = Object.fromEntries(apple.operations.map(op => [op.id, op]))

test('Aides records retain their own connector and original collection', () => {
  assert.equal(manifest.id, 'notes')
  assert.equal(manifest.minAidesVersion, '0.8.3')
  assert.deepEqual(manifest.connectors.map(c => c.id), ['notes', 'apple-notes', 'onenote'])
  assert.deepEqual(local.datasets.map(d => [d.id, d.version]), [['notes', 1]])
  assert.deepEqual(local.operations.map(op => op.id), ['list', 'save', 'delete'])
  for (const op of local.operations) assert.equal(op.execution.adapter, 'storage')
  assert.deepEqual(Object.keys(apple).sort(), ['operations', 'resources'])
  assert.deepEqual(apple.resources, [{id:'apple', type:'resource'}])
})

test('Only scoped, typed Apple Notes operations are exposed', () => {
  assert.deepEqual(Object.keys(operations), ['list', 'search', 'get', 'create', 'update', 'append', 'open'])
  for (const op of apple.operations) {
    assert.deepEqual(op.resources, ['apple'])
    assert.deepEqual(op.availability, op.id === 'open' ? ['view'] : ['view', 'agent'])
    const action = {create:'create', append:'update', update:'update', open:'execute'}[op.id] ?? 'read'
    assert.deepEqual(op.execution, {adapter:'host', capability:'apple', version:1, profile:{id:'apple.notes'}, action})
    assert.deepEqual(op.effects, action === 'read' ? ['read'] :
      action === 'execute' ? ['read', 'execute'] : [action, 'outbound'])
    assert.equal(op.input.additionalProperties, false)
    assert.equal(op.output.additionalProperties, false)
  }
})

test('Reads project no markup and writing never accepts a destination or replacement without revision', () => {
  for (const id of ['list', 'search']) {
    const items = operations[id].output.properties.items
    assert.equal(items.maxItems, 25)
    assert.deepEqual(Object.keys(items.items.properties), ['id','title','modified'])
  }
  assert.deepEqual(operations.get.output.required, ['id','title','modified','revision','text','writable','truncated'])
  for (const id of ['create', 'update', 'append', 'open']) {
    const {input, output} = operations[id]
    const fields = id === 'create' ? ['text'] : id === 'open' ? ['id', 'currentTitle'] :
      ['id', 'revision', 'currentTitle', 'text']
    assert.deepEqual(input.required, fields)
    assert.deepEqual(Object.keys(input.properties), fields)
    assert.deepEqual(output.properties.status.enum, ['verified'])
    assert.deepEqual(output.properties.readBack.enum, [true])
    assert.deepEqual(output.required, ['status', 'readBack'])
  }
})
