import * as React from 'react';
import type { Theme } from '@mui/material/styles';
import { Thread, ThreadModel } from '../../models';
import { useObserverValue } from '../hooks/useObserverValue';
import { ThreadListCache } from '../../models/ThreadListCache';
import { MoreVertIcon } from '../../icons';
import { historyClassNames } from '../core/history/historyClassNames';
import { HistorySlotType } from '../core/history/HistoryType';
import { Threads } from '../../models/Threads';
import ThreadTypeIcon from './ThreadTypeIcon';

// Passed as `sx` rather than hoisted into the `threadsList` styles: consumers
// may replace that slot, or these two, and rely on the styles arriving as props.
const TEXT_SX = {
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
};

const MENU_BUTTON_SX = {
  position: 'absolute',
  right: (theme: Theme) => theme.spacing(1.5),
  top: '50%',
  transform: 'translateY(-50%)',
};

type Props = {
  model: Threads<any, any>;
  thread: ThreadModel;
  selected: boolean;
  setThread: (thread: Thread) => void;
  listModel: ThreadListCache;
  slots: Pick<HistorySlotType, 'listItemRoot' | 'baseListItemText' | 'threadListItemMenuButton'>;
};

const ThreadListItem: React.FC<Props> = ({ model, thread, selected, setThread, listModel, slots }) => {
  const handleClick = React.useCallback((event: React.MouseEvent<HTMLElement>) => {
    listModel.menuConfig.value = {
      anchorEl: event.currentTarget,
      thread,
    };
    event.preventDefault();
    event.stopPropagation();
  }, [listModel]);

  const title = useObserverValue(thread.observableTitle);

  const handleClickListItem = () => {
    model.menuDrawerOpen.value = false;
    setThread(thread.data);
  };

  const classes = [historyClassNames.listItem];
  if (selected) {
    classes.push(historyClassNames.listItemSelected);
  }

  return (
    <slots.listItemRoot
      threadId={thread.id}
      className={classes.join(' ')}
      onClick={handleClickListItem}
    >
      <ThreadTypeIcon type={thread.data.type} />
      <slots.baseListItemText
        className={historyClassNames.listItemText}
        primary={title ?? 'TITLE'}
        sx={TEXT_SX}
      />
      <slots.threadListItemMenuButton
        className={historyClassNames.listItemMenuButton}
        size="small"
        sx={MENU_BUTTON_SX}
        threadId={thread.id}
        onClick={handleClick}
      >
        <MoreVertIcon />
      </slots.threadListItemMenuButton>
    </slots.listItemRoot>
  );
};

export default React.memo(ThreadListItem, (prevProps, nextProps) => {
  return prevProps.selected === nextProps.selected && prevProps.thread.id === nextProps.thread.id;
});
