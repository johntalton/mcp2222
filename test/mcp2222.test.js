import { describe, it } from 'node:test'
import Assert from 'node:assert/strict'

import { MCP2222 } from '@johntalton/mcp2222'

describe('mcp2222', () => {
	describe('from', () => {
		it('constructs', () => {
			const device = MCP2222.from()
			Assert.ok(device instanceof MCP2222)
		})
	})
})
