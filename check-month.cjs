const test = require("node:test")
const assert = require("node:assert/strict")
const fs = require("node:fs")
const vm = require("node:vm")
const js = fs.readFileSync("messengers.js","utf8").split("var WX_Q")[0]
function code(iso,search,page="tw"){
  const context = { document:{body:{dataset:{page}}}, navigator:{userAgent:""}, URLSearchParams,
    location:{search}, Date:class extends Date { constructor(ms){super(ms ?? Date.parse(iso))} } }
  vm.runInNewContext(js,context)
  return context.AD_CODE
}
test("한국 자정으로 월과 연도가 바뀌고 인스타·페이스북·유튜브 유입 구별",()=>{
  const jan="2026-12-31T15:00:00Z"
  assert.equal(code("2026-12-31T14:59:59Z","?utm_content=fb09_tr"),"TW-202612-FB09")
  assert.equal(code(jan,"?utm_content=ig09_tr&utm_source=instagram"),"TW-202701-IG09")
  assert.equal(code(jan,"?utm_source=facebook"),"TW-202701-FB")
  assert.equal(code(jan,"?utm_source=youtube"),"TW-202701-YT")
  assert.equal(code(jan,"?utm_source=constructor"),"TW-202701-W")
  assert.equal(code(jan,"?utm_content=B_1&utm_campaign=cn_test_sg","en"),"B-SG")
})
