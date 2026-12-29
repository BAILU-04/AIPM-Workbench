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

import {reviewSignals} from './review-signals.mjs'
test('review quantities, repeated values, pending work and reversed constraints',()=>{
  assert.deepEqual(reviewSignals('需要 ３ 天。','需要3天。'),[])
  assert.deepEqual(reviewSignals('发送两条，保留两条。','发送一条，保留两条。'),['数量与时间 · 移除 两条 / 新增 一条'])
  assert.deepEqual(reviewSignals('不能导出，限 1.5 秒','允许导出，限 2 秒'),['数量与时间 · 移除 1.5秒 / 新增 2秒','约束与待定项 · 移除 不能 / 新增 允许'])
  assert.match(reviewSignals('小林负责','负责人待确认')[0],/新增 待确认/)
  assert.equal(reviewSignals('原文','3天'.repeat(50001)).length,1)
  assert.deepEqual(reviewSignals('','新增 3 项'),[])
})
