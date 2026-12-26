import type {MarkdownRenderer} from "vitepress"

/** Longest text, in Chinese character widths, that stays on one line in a table cell. */
const SHORT_CELL = 10

/** The width of a text in Chinese characters. A Latin letter counts as half a character. */
function textWidth(text: string): number {
    let width = 0
    for (const char of text) width += /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFF60]/.test(char) ? 1 : .5
    return width
}

/**
 * Marks each table cell as short or long. Chinese text can break between any two characters, so the
 * browser would squeeze a column to the width of one character before the table starts to scroll.
 * The style sheet keeps short cells on one line and gives long cells a minimum width.
 */
export function tableCells(md: MarkdownRenderer) {
    md.core.ruler.push('table_cells', ({tokens}) => {
        tokens.forEach((token, index) => {
            if (token.type !== 'td_open') return
            const text = (tokens[index + 1].children ?? []).map((child) => child.content).join('')
            token.attrJoin('class', textWidth(text) <= SHORT_CELL ? 'cell-short' : 'cell-long')
        })
    })
}
