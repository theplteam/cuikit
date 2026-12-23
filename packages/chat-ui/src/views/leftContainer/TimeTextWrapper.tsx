import { styled } from "@mui/material/styles";
import {getSurfaceColor} from "../utils/colors";
import { HISTORY_GROUP_HEADER_HEIGHT } from "./listMap/historyListMetrics";

const TimeTextWrapper = styled('div')(({ theme }) => ({
  // The virtualizer positions headers from this number. A minimum rather than a
  // fixed height, so a larger `listTimeText` can still grow the header.
  minHeight: HISTORY_GROUP_HEADER_HEIGHT,
  boxSizing: 'border-box',
  padding: theme.spacing(1.5, 2, 1, 1.5),
  position: 'sticky',
  top: 0,
  left: 0,
  backgroundColor: getSurfaceColor(theme),
  zIndex: 1,
}));

export default TimeTextWrapper;
