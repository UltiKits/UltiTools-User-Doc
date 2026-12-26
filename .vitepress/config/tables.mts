import type {MarkdownRenderer} from "vitepress"

/** Longest text, in Chinese character widths, that stays on one line in a table cell. */
const SHORT_CELL = 8

/** A command, or a name without spaces such as a permission, a configuration key or a placeholder. */
const COMMAND_OR_NAME = /^\/|^[\w.%<>*-]+$/

/** The width of a text in Chinese characters. A Latin letter counts as half a character. */
function textWidth(text: string): number {
    let width = 0
    for (const char of text) width += /[\u2E80-\u9FFF\uF900-\uFAFF\uFF00-\uFF60]/.test(char) ? 1 : .5
    return width
}

/**
 * Marks table cells and the code in them for the style sheet. Chinese text can break between any two
 * characters, so the browser would squeeze a column to the width of one character before the table
 * starts to scroll. Short cells stay on one line, and long cells get a minimum width. Commands and
 * names stay on one line too, and a cell with nothing else needs no mark. Other code, such as a
 * default text or a long list, wraps.
 */
export function tableCells(md: MarkdownRenderer) {
    md.core.ruler.push('table_cells', ({tokens, Token}) => {
        tokens.forEach((token, index) => {
            if (token.type !== 'td_open' && token.type !== 'th_open') return
            let names = 0
            let width = 0
            const cell = tokens[index + 1]
            const children: typeof tokens = []
            for (const child of cell.children ?? []) {
                if (child.type === 'code_inline' && COMMAND_OR_NAME.test(child.content)) {
                    child.attrJoin('class', 'code-name')
                    names++
                    // Browsers do not break a line between "、" and the "/" of the next command.
                    if (/[、，；]$/.test(children.at(-1)?.content ?? '')) {
                        children.push(Object.assign(new Token('html_inline', '', 0), {content: '<wbr>'}))
                    }
                } else {
                    width += textWidth(child.content)
                }
                children.push(child)
            }
            cell.children = children
            // Up to three characters are a separator such as "and" between two names.
            if (names > 0 && width <= 3) return
            token.attrJoin('class', names === 0 && width <= SHORT_CELL ? 'cell-short' : 'cell-long')
        })
    })
}
