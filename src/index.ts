export function init(main: HTMLElement): void {
    const rawText = main.innerText;
    let cleanText = rawText.toUpperCase().replaceAll(/[^A-Z0-9()]/g, '');
    const {tree, chars} = parseTreeToString(cleanText);

    main.innerHTML = tree;
    main.style = circSize(chars);
    // main.className = 'palindrome';
}

function parseTreeToString(s: string, counter?: boolean): {tree: string, offset: number, chars: number} {
    let tree = '';
    let i = 0;
    let chars = 0;
    const spin = counter === undefined ? '' : (counter ? ' counter' : ' clockwise');
    while (i < s.length) {
        const L = s[i]!;
        i++;
        if (L === '(') {
            const {tree: subtree, offset, chars: subchars} = parseTreeToString(s.substring(i), !counter);
            tree += `<span class="center${counter === undefined ? ' clockwise' : spin}" style="${circSize(subchars)}">${subtree}</span>\n`;
            chars += subchars;
            i += offset;
        } else if (L == ')') {
            break;
        } else {
            tree += `<span class="letter${spin}">${L}</span>\n`;
            chars++;
        }
    }
    return {
        offset: i,
        chars,
        tree
    }
}

function circSize(chars: number): string {
    return `height: ${chars * 2}em; width: ${chars * 2}em;`
}