import * as React from 'react';
import MarkdownComponentSmoother from './smooth/MarkdownComponentSmoother';

type Props = React.PropsWithChildren<{
  inProgress: boolean;
  component: React.JSXElementConstructor<any>;
  componentProps?: any;
  // How markdown-to-jsx renders `p` — the wrapper a loose item puts its text in.
  paragraph: { component: React.ElementType, props: Record<string, any> };
  // Components that render block-level markdown (`p`, nested lists, code blocks…).
  blockComponents: React.ElementType[];
}>;

const isBlank = (child: React.ReactNode) => typeof child === 'string' && !child.trim();

/**
 * Gives a list item the same element tree whether its list is tight or loose.
 *
 * markdown-to-jsx renders a tight item's text straight into the `<li>`, but a loose one's
 * (`- A\n\n- B`) inside a `<p>`. A list turns loose the moment a blank line between items
 * streams in, so the items already on screen switch from `li > strong` to `li > p > strong`.
 * React can't match those, it remounts every node in the item with the pending class, and
 * text that had already faded in disappears and fades in again.
 *
 * Wrapping a tight item's inline run in the very `<p>` a loose item gets — same component,
 * same key — leaves nothing for React to remount when the list flips.
 */
const MessageMarkdownLi: React.FC<Props> = ({ children, paragraph, blockComponents, componentProps, ...props }) => {
  const normalized = React.useMemo(() => {
    const list = Array.isArray(children) ? children : [children];
    const result: React.ReactNode[] = [];
    let run: React.ReactNode[] = [];
    // markdown-to-jsx keys an item's blocks by their index among all of its nodes, stray
    // newline strings included, so the two layouts would not agree. Counting only elements
    // gives the same key to the same block in both.
    let blockIndex = 0;

    const flush = () => {
      if (run.every(isBlank)) {
        result.push(...run);
      } else {
        result.push(React.createElement(
          paragraph.component,
          { ...paragraph.props, key: `li-block-${blockIndex++}` },
          run,
        ));
      }

      run = [];
    };

    list.forEach((child) => {
      if (React.isValidElement(child) && blockComponents.includes(child.type as React.ElementType)) {
        flush();
        result.push(React.cloneElement(child, { key: `li-block-${blockIndex++}` }));
      } else {
        run.push(child);
      }
    });

    flush();

    return result;
  }, [children, paragraph, blockComponents]);

  return (
    <MarkdownComponentSmoother {...props} componentProps={componentProps}>
      {normalized}
    </MarkdownComponentSmoother>
  );
}

export default MessageMarkdownLi;
