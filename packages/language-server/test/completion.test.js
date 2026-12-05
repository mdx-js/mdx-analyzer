/**
 * @import {LanguageServerHandle} from '@volar/test-utils'
 */
import assert from 'node:assert/strict'
import {rmSync, writeFileSync} from 'node:fs'
import {afterEach, beforeEach, test} from 'node:test'

import {createServer, fixturePath, fixtureUri} from './utils.js'

/** @type {LanguageServerHandle} */
let serverHandle

beforeEach(async () => {
  serverHandle = createServer()
  await serverHandle.initialize(fixtureUri('node16'), {})
})

afterEach(() => {
  serverHandle.connection.dispose()
})

test('ignore completion in markdown content', async () => {
  const {uri} = await serverHandle.openTextDocument(
    fixturePath('node16/completion.mdx'),
    'mdx'
  )
  const result = await serverHandle.sendCompletionRequest(uri, {
    line: 8,
    character: 10
  })

  assert.deepEqual(result, {isIncomplete: false, items: []})
})

test('watch all files so new images appear in path completions', async () => {
  /** @type {undefined | {watchers: {globPattern: string}[]}} */
  let watchedFiles
  serverHandle.connection.dispose()
  serverHandle = createServer()

  /** @type {Promise<void>} */
  const watcherRegistered = new Promise((resolve) => {
    serverHandle.connection.onRequest('client/registerCapability', (params) => {
      for (const registration of params.registrations) {
        if (registration.method === 'workspace/didChangeWatchedFiles') {
          watchedFiles = registration.registerOptions
        }
      }

      resolve()
      return null
    })
  })
  await serverHandle.initialize(
    fixtureUri('node16'),
    {},
    {
      workspace: {
        didChangeWatchedFiles: {dynamicRegistration: true}
      }
    }
  )
  await watcherRegistered

  assert.deepEqual(watchedFiles, {watchers: [{globPattern: '**/*'}]})
})

test('refresh path completions after a file is created', async (t) => {
  serverHandle.connection.dispose()
  serverHandle = createServer()
  await serverHandle.initialize(
    fixtureUri('node16'),
    {},
    {
      workspace: {
        didChangeWatchedFiles: {dynamicRegistration: false}
      }
    }
  )

  const imagePath = fixturePath('node16/new-image.png')
  const {uri} = await serverHandle.openTextDocument(
    fixturePath('node16/image-completion.mdx'),
    'mdx'
  )
  const position = {line: 0, character: 7}

  await serverHandle.sendCompletionRequest(uri, position)
  writeFileSync(imagePath, 'x')
  t.after(() => {
    rmSync(imagePath, {force: true})
  })

  let result = await serverHandle.sendCompletionRequest(uri, position)
  assert.ok(result)
  assert.equal(
    result.items.some((item) => item.label === 'new-image.png'),
    false
  )

  await serverHandle.didChangeWatchedFiles([
    {uri: fixtureUri('node16/new-image.png'), type: 1}
  ])
  result = await serverHandle.sendCompletionRequest(uri, position)
  assert.ok(result)
  assert.equal(
    result.items.some((item) => item.label === 'new-image.png'),
    true
  )
})
