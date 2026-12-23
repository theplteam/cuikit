import * as React from 'react';
import { TypographyProps } from '@mui/material/Typography';
import MarkdownTexts from './MessageMarkdownTexts';
import MarkdownLazyComponentSmoother from './smooth/MarkdownLazyComponentSmoother';

type Props = {
  pSlot: React.JSXElementConstructor<TypographyProps>;
  pSlotProps: TypographyProps;
  inProgress: boolean;
} & React.JSX.IntrinsicElements['p'];

// Text, or inline formatting around it. A paragraph that so far holds only `**Label:**` must
// already render through `MarkdownTexts`: switching from the fragment to it once the first
// plain word arrives would remount the `<strong>` that has already faded in.
const isTextual = (child: React.ReactNode) => (typeof child === "string" && child !== "\n")
  || (React.isValidElement(child) && child.type === MarkdownLazyComponentSmoother);

const MessageMarkdownParagraphParser: React.FC<Props> = ({ pSlot, pSlotProps, children, inProgress: inProgress, ...props }) => {
  return React.Children.toArray(children).some(isTextual) ? (
    <MarkdownTexts
      inProgress={inProgress}
      component={pSlot}
      componentProps={{
        ...pSlotProps,
        ...props as TypographyProps
      }}
    >
      {children}
    </MarkdownTexts>

    // TODO: Images are wrapped in a <p> tag. This is not a bug and will not be fixed.
    //  @see https://github.com/quantizor/markdown-to-jsx/issues/209#issuecomment-417712075
  ) : (
    <React.Fragment key={props.key}>
      {children}
    </React.Fragment>
  )
}

export default React.memo(MessageMarkdownParagraphParser);

// Same rendering under a separate type, so a `<span>` can be told apart from a `<p>` by
// `element.type` (see `MessageMarkdownLi`) — both default to the same Typography slot.
const MessageMarkdownSpanParserComponent: React.FC<Props> = (props) => <MessageMarkdownParagraphParser {...props} />;

export const MessageMarkdownSpanParser = React.memo(MessageMarkdownSpanParserComponent);
