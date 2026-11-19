/**
 * Turns Markdown images into numbered newspaper figures.
 *
 *   ![Caption text](../../assets/x.jpg)            -> one figure, "Fig. 1  Caption text"
 *   ![A](a.jpg) ![B](b.jpg) ![C](c.jpg)             -> a "plate" of 2-3 figures side by side
 *
 * Images must be alone on their line (a paragraph with only images in it).
 */
export default function rehypeFigures() {
  return (tree) => {
    let n = 0;
    const isBlank = (c) => c.type === 'text' && !c.value.trim();
    const makeFigure = (img) => {
      n += 1;
      const caption = String(img.properties.title || img.properties.alt || '');
      delete img.properties.title;
      img.properties.loading = 'lazy';
      return {
        type: 'element',
        tagName: 'figure',
        properties: { className: ['fig', 'reveal'] },
        children: [
          img,
          {
            type: 'element',
            tagName: 'figcaption',
            properties: {},
            children: [
              { type: 'element', tagName: 'span', properties: { className: ['fig-num'] }, children: [{ type: 'text', value: `Fig. ${n}` }] },
              { type: 'text', value: ' ' + caption },
            ],
          },
        ],
      };
    };
    const walk = (node) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type === 'element' && child.tagName === 'p') {
          const kids = child.children.filter((c) => !isBlank(c));
          if (kids.length && kids.every((c) => c.type === 'element' && c.tagName === 'img')) {
            const figs = kids.map(makeFigure);
            if (figs.length === 1) return figs[0];
            return { type: 'element', tagName: 'div', properties: { className: ['plate', `plate-${Math.min(figs.length, 3)}`] }, children: figs };
          }
        }
        walk(child);
        return child;
      });
    };
    walk(tree);
  };
}
