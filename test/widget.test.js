const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const pkg = require('../package.json')
const widget = pkg.electerm
const fields = Object.fromEntries(widget.configs.map(field => [field.name, field]))

test('first import starts one instance with a black background and auto-run enabled', () => {
  assert.equal(widget.id, 'terminal-background')
  assert.equal(widget.version, pkg.version)
  assert.equal(widget.type, 'instance')
  assert.equal(widget.singleInstance, true)
  assert.equal(widget.autoRun, true)
  assert.equal(fields.autoRun.type, 'boolean')
  assert.equal(fields.autoRun.default, true)
  assert.equal(fields.background.type, 'color')
  assert.equal(fields.background.default, '#000000')
  assert.deepEqual(widget.assets.settings, ['background'])
})

test('English and Simplified Chinese cover the widget and every setting', () => {
  for (const locale of [widget, widget.i18n.zh_cn]) {
    const localized = locale === widget ? fields : locale.configs
    const pattern = locale === widget ? /[a-z]/i : /\p{Script=Han}/u
    assert.match(locale.name, pattern)
    assert.match(locale.description, pattern)
    for (const name of Object.keys(fields)) {
      assert.match(localized[name].label, pattern)
      assert.match(localized[name].description, pattern)
    }
  }
})

test('the client hook only overrides background across theme changes', () => {
  const hooks = []
  const context = vm.createContext({ electerm: { onThemeApply: fn => hooks.push(fn) } })
  for (const file of widget.assets.js) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context)
  }
  assert.equal(hooks.length, 1)
  for (const background of [fields.background.default, '#123456']) {
    for (const main of ['#fff', '#222']) {
      const result = hooks[0]({
        settings: { background },
        themeConfig: Object.freeze({ background: main, foreground: '#aaa' }),
        uiThemeConfig: Object.freeze({ main })
      })
      assert.deepEqual(structuredClone(result), { themeConfig: { background } })
    }
  }
})
