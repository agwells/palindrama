export function init(main: HTMLElement): void {
    const rawText = main.innerText;
    let cleanText = rawText.toUpperCase().replaceAll(/[^A-Z0-9()]/g, '');
    const {tree, chars} = parseTree(cleanText);
    console.log(JSON.stringify(tree));
    main.style = circSize(chars);
    main.replaceChildren();
    treeToHTML(main, tree, false);
    // main.className = 'palindrome';
}

type Tree = Array<string | Tree>;

function parseTree(s: string): {tree: Tree, offset: number, chars: number} {
    let tree = [];
    let i = 0;
    let chars = 0;
    while (i < s.length) {
        const L = s[i]!;
        i++;
        if (L === '(') {
            let {tree: subtree, offset, chars: subchars} = parseTree(s.substring(i));
            if (subtree.length === 0) {
                continue;
            }
            // Strip out unnecessary double parentheses
            if (subtree.length === 1) {
                const subsubtree = subtree[0]!;
                if (subsubtree.length === 0) {
                    continue;
                }
                if (Array.isArray(subsubtree)){
                    tree.push(...subsubtree);
                } else {
                    tree.push(subsubtree);
                }
            } else {
                tree.push(subtree);
            }
            chars += subchars;
            i += offset;
        } else if (L == ')') {
            break;
        } else {
            tree.push(L);
            chars++;
        }
    }
    return {
        offset: i,
        chars,
        tree
    }
}

function treeToHTML(parent: HTMLElement, tree: Tree, clockwise: boolean): number {
    const spin = clockwise ? 'clockwise' : 'counter';
    let len = 0;
    for (let item of tree) {
        const el = document.createElement('div');
        if (Array.isArray(item)) {
            // Get rid of double parentheses.
            el.className = `center ${spin}`;
            const sublen = treeToHTML(el, item, !clockwise);
            el.style = circSize(sublen);
            len += sublen;
        } else {
            el.className = `letter ${spin}`;
            el.innerText = item;
            len++;
        }
        parent.appendChild(el);
    }
    return len;
}

function circSize(chars: number): string {
    return `height: ${chars * 2}em; width: ${chars * 2}em;`
}