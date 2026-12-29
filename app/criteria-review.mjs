import {diffChars} from 'diff'

// Plain text only. Keep an immutable record of each accepted PRD.
export function acceptCriteria(previous, policy, rule, input) {
  const criteria = input.trim()
  if (!criteria || criteria.length > 150 || !rule.trim() || !['flag','hold'].includes(policy)) {
    throw new RangeError('请先选择处理规则并填写 1 至 150 字的验收标准。')
  }
  const revision = (previous?.revision ?? 0) + 1
  const delta = previous ? diffChars(previous.criteria, criteria).map(
    ({added, removed, value}) => Object.freeze({kind: added ? 'add' : removed ? 'remove' : 'same', text:value})
  ) : []
  const ruleChanged = Boolean(previous && previous.rule !== rule)
  return Object.freeze({revision, policy, rule, criteria, ruleChanged, delta:Object.freeze(delta)})
}

export { reviewSignals } from './review-signals.mjs'
