import * as React from 'react';
import { useHistoryContext } from '../core/history/HistoryContext';

type Props = {
  type?: string;
};

/**
 * Reads the icon map from context so that icons supplied or changed at runtime
 * repaint only the icon, without re-rendering the memoized row around it.
 */
const ThreadTypeIcon: React.FC<Props> = ({ type }) => {
  const { threadTypeIcons } = useHistoryContext();

  return (type && threadTypeIcons?.[type]) || null;
};

export default ThreadTypeIcon;
