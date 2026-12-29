import { diffArrays } from 'diff'

// Rule-based review cues, never an approval or a semantic judgement.
const quantities = /(?:[<>≤≥]=?\s*)?(?:\d+(?:[.:]\d+)*\s*(?:%|％|ms|秒钟?|分钟|小时|毫秒|个|天|周|月|年|条|次|人|份|项|页|元|分|字|行|步|台|万|亿|GB|MB|KB)?|[零一二两三四五六七八九十百千万]+(?:秒|分钟|小时|天|周|个月|个|条|次|人|份|项|页|元|字|行|步|台))/giu
const conditions = /不得|禁止|不允许|不能|不应|无需|不超过|不少于|不低于|不高于|不包含|必须|至少|至多|最多|超过|仅限|允许|待确认|待补充|待定|TBD|TODO/giu
function tokens(text, pattern) {
  return (text.normalize('NFKC').match(pattern) || []).map(v=>v.replace(/\s/g,''))
}
function display(words) {
  return words.slice(0,4).map(v=>v.length>22?v.slice(0,20)+'…':v).join('、')+(words.length>4?' 等 '+words.length+' 处':'')
}
export function reviewSignals(before, after) {
  if (!before?.trim() || before === after) return []
  if (before.length + after.length > 100000) return ['长文档未自动比对，请核对数字与约束。']
  const notes=[]
  for (const [name, pattern] of [['数量与时间',quantities],['约束与待定项',conditions]]) {
    const a=tokens(before,pattern), b=tokens(after,pattern)
    // Bound the Myers search even for large pasted tables.
    const changes=diffArrays(a,b,{maxEditLength:200,timeout:50})
    if(!changes){notes.push(name+'改动较多，请查看全文。');continue}
    const removed=changes.filter(c=>c.removed).flatMap(c=>c.value)
    const added=changes.filter(c=>c.added).flatMap(c=>c.value)
    if (removed.length || added.length) {
      notes.push(name+' · '+[removed.length?'移除 '+display(removed):'',added.length?'新增 '+display(added):''].filter(Boolean).join(' / '))
    }
  }
  return notes
}
