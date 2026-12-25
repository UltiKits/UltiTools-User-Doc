import {execFileSync} from "node:child_process"

function git(...args: string[]): string {
    return execFileSync('git', args, {
        encoding: 'utf8',
        timeout: 60_000,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: {...process.env, GIT_TERMINAL_PROMPT: '0'},
    }).trim()
}

/**
 * "Last updated" comes from the Git history. The host builds from a shallow clone, where every
 * file appears to have changed in the newest commit, so fetch the missing history first.
 * Returns false when it is still incomplete; the site then shows no date instead of a wrong one.
 */
export function ensureFullHistory(): boolean {
    try {
        if (git('rev-parse', '--is-shallow-repository') === 'true') {
            git('fetch', '--unshallow', '--no-tags', 'origin')
        }
        if (git('rev-parse', '--is-shallow-repository') === 'false') return true
    } catch (error) {
        console.warn(error instanceof Error ? error.message : error)
    }
    console.warn('The Git history is incomplete: pages are built without "last updated" dates.')
    return false
}
