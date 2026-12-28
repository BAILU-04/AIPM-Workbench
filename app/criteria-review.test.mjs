import test from 'node:test'
import assert from 'node:assert/strict'
import {acceptCriteria} from './criteria-review.mjs'

test('first approval, Chinese revision, and rule changes remain distinguishable', () => {
  const first = acceptCriteria(null,'flag','保留','导出两条待办。')
  const next = acceptCriteria(first,'hold','暂存','导出一条待办。')
  assert.equal(next.ruleChanged,true)
  assert.deepEqual(next.delta.filter(d=>d.kind!=='same').map(d=>d.text),['两','一'])
  assert.equal(first.criteria,'导出两条待办。')
  assert.equal(next.revision,2)
  assert.throws(()=>{next.delta[0].text='a'},TypeError)
  assert.equal(acceptCriteria(next,'hold','暂存',next.criteria).ruleChanged,false)
})
test('missing decisions and blank or oversized criteria cannot be approved',()=>{
  for (const input of [' ','x'.repeat(151)]) assert.throws(()=>acceptCriteria(null,'flag','保留',input))
  assert.throws(()=>acceptCriteria(null,'','保留','可以验收'))
})
