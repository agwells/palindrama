export function init(main: HTMLElement): void {
    const rawText = main.innerText;
    let cleanText = rawText.toUpperCase().replaceAll(/[^A-Z0-9()]/g, '');
    const {tree, chars} = parseTree(cleanText);
    console.log(JSON.stringify(tree));
    // main.style = circSize(chars);
    main.replaceChildren();
    main.style.setProperty('--ltrWidth', `${100 / chars}%`);
    treeToHTML(main, tree);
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

function treeToHTML(parent: HTMLElement, tree: Tree, counter?: boolean): number {
    const isTop = counter === undefined;
    const spin = counter ? 'counter' : 'clockwise';
    const letterSpin = isTop ? '' : spin;
    let len = 0;
    for (let item of tree) {
        const el = document.createElement('div');
        if (Array.isArray(item)) {
            const inner = document.createElement('div');
            inner.className = 'center';
            inner.style.width = '100%';
            inner.style.height = '100%';

            el.appendChild(inner);
            el.className = spin;
            const sublen = treeToHTML(inner, item, !counter);
            const ltrWidth = `calc(${sublen} * var(--ltrWidth))`;
            el.style.height = ltrWidth;
            el.style.width = ltrWidth;
            len += sublen;
        } else {
            el.className = `letter ${letterSpin}`;
            el.innerText = item;
            len++;
        }
        parent.appendChild(el);
    }
    parent.style.setProperty('--ltrWidth', `${100 / len}%`);
    return len;
}

function circSize(chars: number): string {
    return `height: calc(${chars} * var(--ltrWidth) ); width: calc(${chars} * var(--ltrWidth) );`
}