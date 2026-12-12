const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const extraSource = fs.readFileSync("scenarios-extra.js", "utf8") + "\nglobalThis.__items = additionalScenarios;";
const context = {};
vm.runInNewContext(extraSource, context);
const extras = context.__items;
const knownIds = new Set(["bank", "parcel", "job", "relative", "support"]);
const knownIcons = new Set(["bank", "parcel", "job", "relative", "support"]);
const requiredChoiceFields = ["label", "tone", "tag", "title", "feedback", "impact"];
const requiredNodeFields = ["step", "channel", "sender", "message", "prompt", "choices"];

assert.equal(extras.length, 12, "預期新增 12 個情境");
for (const scenario of extras) {
  assert.ok(!knownIds.has(scenario.id), `情境識別碼重複：${scenario.id}`);
  knownIds.add(scenario.id);
  assert.ok(knownIcons.has(scenario.icon), `找不到圖示：${scenario.id} (${scenario.icon})`);
  assert.ok(scenario.sources?.length, `缺少參考來源：${scenario.id}`);
  for (const source of scenario.sources) {
    const url = new URL(source.url);
    assert.equal(url.protocol, "https:", `來源必須使用 HTTPS：${scenario.id}`);
    assert.ok(source.title, `來源缺少標題：${scenario.id}`);
  }

  const nodes = scenario.nodes;
  assert.ok(nodes?.start, `缺少起始節點：${scenario.id}`);
  const visited = new Set();
  const queue = ["start"];
  let terminalChoiceFound = false;
  while (queue.length) {
    const nodeId = queue.shift();
    if (visited.has(nodeId)) continue;
    visited.add(nodeId);
    const node = nodes[nodeId];
    assert.ok(node, `分支指向不存在的節點：${scenario.id}/${nodeId}`);
    for (const field of requiredNodeFields) assert.ok(node[field] !== undefined, `節點缺少 ${field}：${scenario.id}/${nodeId}`);
    assert.ok(node.choices.length > 0, `節點沒有選項：${scenario.id}/${nodeId}`);
    for (const choice of node.choices) {
      for (const field of requiredChoiceFields) assert.ok(choice[field], `選項缺少 ${field}：${scenario.id}/${nodeId}`);
      assert.ok(["risk", "safe", "caution"].includes(choice.tone), `未知選項類型：${scenario.id}/${nodeId}`);
      if (choice.next) {
        assert.ok(nodes[choice.next], `分支指向不存在的節點：${scenario.id}/${nodeId} → ${choice.next}`);
        queue.push(choice.next);
      } else terminalChoiceFound = true;
    }
  }
  assert.deepEqual([...visited].sort(), Object.keys(nodes).sort(), `有不可到達節點：${scenario.id}`);
  assert.ok(terminalChoiceFound, `沒有可完成情境的選項：${scenario.id}`);
}

const app = fs.readFileSync("app.js", "utf8");
const html = fs.readFileSync("index.html", "utf8");
const readme = fs.readFileSync("README.md", "utf8");
assert.ok(app.includes("scenarios.push(...additionalScenarios)"), "app.js 未載入新增情境資料");
assert.ok(html.indexOf('src="./scenarios-extra.js"') < html.indexOf('src="./app.js"'), "情境資料必須先於互動程式載入");
assert.ok(readme.includes("17 個情境"), "README 未更新情境數量");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML 有重複 id");
for (const id of ["scenario-search", "category-filter", "status-filter", "random-scenario", "reset-progress", "scenario-grid", "source-list"]) {
  assert.ok(ids.includes(id), `HTML 缺少互動元件：${id}`);
}

console.log(`驗證通過：共 ${knownIds.size} 個情境（新增 ${extras.length} 個），所有分支均可到達完成頁。`);
console.log("驗證通過：所有新增情境有 HTTPS 來源、唯一識別碼、有效圖示及完整選項回饋。");
console.log("驗證通過：HTML 識別碼不重複，資料載入順序及互動元件齊全。");
