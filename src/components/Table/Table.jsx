import { useId, useMemo } from 'react';
import PropTypes from 'prop-types';
import { styled, css } from 'styled-components';

import { spacing } from '../../tokens/spacing';
import { radii } from '../../tokens/radii';
import { typography } from '../../tokens/typography';
import { themeVars } from '../../tokens/theme';
import { DarkModeScope, useDarkMode } from '../ThemeProvider/darkMode';
import useControlledState from '../../hooks/useControlledState';
import ChevronDown from '../Icons/ChevronDown';
import ChevronUp from '../Icons/ChevronUp';
import SortVertical from '../Icons/SortVertical';
import Shimmer from '../Shimmer';
import sortRows from './sortRows';

const CELL_PADDING = {
  small: `${spacing.sm} ${spacing.md}`,
  medium: `${spacing.md} ${spacing.lg}`,
  large: `${spacing.lg} ${spacing.xl}`,
};
const ARIA_SORT = { asc: 'ascending', desc: 'descending' };
const NEXT_DIRECTION = { asc: 'desc', desc: null };

const ScrollArea = styled.div`
  ${({ $scope }) => $scope}
  width: 100%;
  max-height: ${({ $maxHeight }) => $maxHeight};
  overflow: auto;
  box-sizing: border-box;
  border: 1px solid ${themeVars.border};
  border-radius: ${radii.lg};
  background: ${themeVars.surface};

  &:focus-visible {
    outline: 2px solid ${themeVars.focusRing};
    outline-offset: 2px;
  }
`;

// Separate borders: collapsed ones scroll away from a sticky header.
const StyledTable = styled.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: ${typography.fontSize.sm};
  line-height: ${typography.lineHeight.normal};
  color: ${themeVars.textPrimary};
`;

const Caption = styled.caption`
  padding: ${spacing.md} ${spacing.lg};
  text-align: left;
  font-weight: ${typography.fontWeight.semibold};
`;

const cell = css`
  padding: ${({ $size }) => CELL_PADDING[$size] ?? CELL_PADDING.medium};
  text-align: ${({ $align }) => $align || 'left'};
`;

const HeaderCell = styled.th`
  ${cell}
  width: ${({ $width }) => $width};
  background: ${themeVars.surfaceMuted};
  border-bottom: 1px solid ${themeVars.border};
  color: ${themeVars.textSecondary};
  font-weight: ${typography.fontWeight.semibold};
  white-space: nowrap;

  ${({ $isSticky }) =>
    $isSticky &&
    css`
      position: sticky;
      top: 0;
      z-index: 1;
    `}
`;

const SortButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.xs};
  padding: 0;
  border: none;
  border-radius: ${radii.sm};
  background: none;
  font: inherit;
  color: ${({ $isSorted }) => ($isSorted ? themeVars.textPrimary : 'inherit')};
  cursor: pointer;

  &:hover {
    color: ${themeVars.textPrimary};
  }

  &:focus-visible {
    outline: 2px solid ${themeVars.focusRing};
    outline-offset: 2px;
  }
`;

const Row = styled.tr`
  ${({ $isStriped }) =>
    $isStriped &&
    css`
      &:nth-child(even) {
        background: ${themeVars.surfaceMuted};
      }
    `}

  &:not(:last-child) > td {
    border-bottom: 1px solid ${themeVars.border};
  }
`;

const Cell = styled.td`
  ${cell}
`;

const EmptyCell = styled.td`
  padding: ${spacing['3xl']} ${spacing.lg};
  text-align: center;
  color: ${themeVars.textSecondary};
`;

const SortIcon = ({ direction }) => {
  if (direction === 'asc') return <ChevronUp size={16} aria-hidden='true' />;
  if (direction === 'desc') return <ChevronDown size={16} aria-hidden='true' />;
  return <SortVertical size={16} aria-hidden='true' />;
};

const Table = ({
  columns = [],
  data = [],
  rowKey = 'id',
  caption,
  sort: controlledSort,
  defaultSort = null,
  onSortChange,
  isManualSort = false,
  size = 'medium',
  isStriped = false,
  isLoading = false,
  loadingRows = 5,
  emptyMessage = 'No data',
  maxHeight,
  isDark: isDarkProp,
  'aria-label': ariaLabel,
  ...rest
}) => {
  const { isDark, scope } = useDarkMode(isDarkProp);
  const captionId = useId();
  const [sort, setSort] = useControlledState(controlledSort, defaultSort, onSortChange);

  const rows = useMemo(() => {
    const column = sort && columns.find(({ key }) => key === sort.key);
    if (!column || isManualSort) return data;
    return sortRows(data, column, sort.direction);
  }, [data, columns, sort, isManualSort]);

  const getRowKey = (row, index) =>
    (typeof rowKey === 'function' ? rowKey(row, index) : row[rowKey]) ?? index;

  const handleSort = (key) => {
    const direction = sort?.key === key ? NEXT_DIRECTION[sort.direction] : 'asc';
    setSort(direction ? { key, direction } : null);
  };

  const renderBody = () => {
    if (isLoading) {
      return Array.from({ length: loadingRows }, (_, index) => (
        <Row key={index} aria-hidden='true'>
          {columns.map(({ key }) => (
            <Cell key={key} $size={size}>
              <Shimmer height='1.6rem' role='presentation' label={null} />
            </Cell>
          ))}
        </Row>
      ));
    }

    if (!rows.length) {
      return (
        <tr>
          <EmptyCell colSpan={columns.length || 1}>{emptyMessage}</EmptyCell>
        </tr>
      );
    }

    return rows.map((row, index) => (
      <Row key={getRowKey(row, index)} $isStriped={isStriped}>
        {columns.map(({ key, render, align }) => (
          <Cell key={key} $size={size} $align={align}>
            {render ? render(row[key], row, index) : row[key]}
          </Cell>
        ))}
      </Row>
    ));
  };

  // A scrollable area must be focusable to be scrolled with the keyboard.
  const scrollProps = maxHeight && {
    role: 'region',
    tabIndex: 0,
    'aria-label': ariaLabel,
    'aria-labelledby': !ariaLabel && caption ? captionId : undefined,
  };

  return (
    <DarkModeScope value={isDark}>
      <ScrollArea {...rest} {...scrollProps} $maxHeight={maxHeight} $scope={scope}>
        <StyledTable aria-label={ariaLabel} aria-busy={isLoading || undefined}>
          {caption && <Caption id={captionId}>{caption}</Caption>}
          <thead>
            <tr>
              {columns.map(({ key, header, align, width, isSortable }) => {
                const direction = sort?.key === key ? sort.direction : undefined;
                return (
                  <HeaderCell
                    key={key}
                    scope='col'
                    aria-sort={ARIA_SORT[direction]}
                    $size={size}
                    $align={align}
                    $width={width}
                    $isSticky={Boolean(maxHeight)}
                  >
                    {isSortable ? (
                      <SortButton
                        type='button'
                        onClick={() => handleSort(key)}
                        $isSorted={Boolean(direction)}
                      >
                        {header}
                        <SortIcon direction={direction} />
                      </SortButton>
                    ) : (
                      header
                    )}
                  </HeaderCell>
                );
              })}
            </tr>
          </thead>
          <tbody>{renderBody()}</tbody>
        </StyledTable>
      </ScrollArea>
    </DarkModeScope>
  );
};

const sortShape = PropTypes.shape({
  key: PropTypes.string.isRequired,
  direction: PropTypes.oneOf(['asc', 'desc']).isRequired,
});

Table.propTypes = {
  /** Dark colors when true, light when false. Follows the surrounding component or ThemeProvider when not set */
  isDark: PropTypes.bool,
  /** Column definitions */
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      /** Row property shown in the column; also identifies the column when sorting */
      key: PropTypes.string.isRequired,
      /** Header cell content */
      header: PropTypes.node,
      /** Custom cell renderer: `(value, row, rowIndex) => node` */
      render: PropTypes.func,
      /** Text alignment. Defaults to `'left'` */
      align: PropTypes.oneOf(['left', 'center', 'right']),
      /** CSS width of the column */
      width: PropTypes.string,
      /** Adds a sort button to the header */
      isSortable: PropTypes.bool,
      /** Returns the value to sort a row by. Defaults to `row[key]` */
      sortValue: PropTypes.func,
    })
  ),
  /** Row objects */
  data: PropTypes.arrayOf(PropTypes.object),
  /** Row property, or `(row, index) => key`, that uniquely identifies a row. Defaults to `'id'` */
  rowKey: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  /** Visible table title, also used as its accessible name */
  caption: PropTypes.node,
  /** Current sort when controlled. Pass `null` for unsorted */
  sort: sortShape,
  /** Initial sort when uncontrolled */
  defaultSort: sortShape,
  /** Called with `{ key, direction }`, or `null` when sorting is cleared */
  onSortChange: PropTypes.func,
  /** Leaves row order to the caller, for server-side sorting */
  isManualSort: PropTypes.bool,
  /** Cell density. Defaults to `'medium'` */
  size: PropTypes.oneOf(['small', 'medium', 'large']),
  /** Tints alternate rows */
  isStriped: PropTypes.bool,
  /** Replaces rows with placeholders */
  isLoading: PropTypes.bool,
  /** Number of placeholder rows while loading. Defaults to `5` */
  loadingRows: PropTypes.number,
  /** Shown when there are no rows */
  emptyMessage: PropTypes.node,
  /** Maximum CSS height. The body scrolls under a fixed header when set */
  maxHeight: PropTypes.string,
  /** Accessible name when there is no caption */
  'aria-label': PropTypes.string,
};

export default Table;
