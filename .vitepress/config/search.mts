/**
 * Splits text for the local search index and for queries.
 * Like the MiniSearch default it splits at spaces and punctuation. Chinese has no spaces between
 * words, so a run of Chinese characters is also cut into overlapping pairs: 忘记密码 becomes
 * 忘记, 记密 and 密码.
 *
 * VitePress sends the source text of this function to the browser. It must not use anything
 * declared outside its body.
 */
export function tokenize(text: string): string[] {
    const tokens: string[] = []
    for (const word of text.split(/[\n\r\p{Z}\p{P}]+/u)) {
        for (const part of word.match(/\p{Script=Han}+|\P{Script=Han}+/gu) ?? ['']) {
            const chars = Array.from(part)
            if (chars.length < 3 || !/\p{Script=Han}/u.test(part)) {
                tokens.push(part)
                continue
            }
            for (let i = 0; i < chars.length - 1; i++) {
                tokens.push(chars[i] + chars[i + 1])
            }
        }
    }
    return tokens
}
