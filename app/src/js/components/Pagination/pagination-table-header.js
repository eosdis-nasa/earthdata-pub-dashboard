import React from 'react';
import PropTypes from 'prop-types';

const PAGE_SIZES = [5, 10, 20, 30, 40, 50];
// With this many pages or fewer the footer already lists every page as a button.
const PAGE_SELECT_MIN = 6;
// Longer page lists are split into option groups of this size.
const PAGE_GROUP_SIZE = 10;

const pageRange = (start, end) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

const pageGroups = (pageCount) => {
  const groups = [];
  for (let start = 1; start <= pageCount; start += PAGE_GROUP_SIZE) {
    groups.push({ start, end: Math.min(start + PAGE_GROUP_SIZE - 1, pageCount) });
  }
  return groups;
};

let nextGroupId = 0;

const renderPageOption = (pageNumber) => (
  <option key={pageNumber} value={pageNumber}>{pageNumber}</option>
);

const PaginationTableHeader = ({
  canPreviousPage,
  canNextPage,
  pageOptions,
  pageCount,
  gotoPage,
  nextPage,
  previousPage,
  setPageSize,
  pageIndex,
  pageSize,
}) => {
  // Each table needs its own radio group name (React 17 has no useId).
  const groupIdRef = React.useRef(null);
  if (groupIdRef.current === null) {
    nextGroupId += 1;
    groupIdRef.current = nextGroupId;
  }
  const groupId = groupIdRef.current;
  if (pageOptions.length && (pageIndex + 1) > pageOptions.length) {
    const search = document.getElementsByClassName('search');
    if (search.length > 0) {
      setTimeout(() => {
        gotoPage(0);
        document.getElementsByClassName('search')[0].value = search[0].value;
      }, 1000);
    }
  }
  return (
    <ul className="pagination pagination--bar">
      <li className="pagination__status">Page {pageOptions.length ? pageIndex + 1 : 0} of {pageOptions.length}</li>
      <li className="pagination__nav">
        <button type="button" className="page-link" aria-label="Previous page" onClick={() => previousPage()} disabled={!canPreviousPage}>{'<'} Previous</button>
        {pageCount > PAGE_SELECT_MIN && (
          <select
            aria-label="Choose page"
            className="page-dropdown"
            value={pageIndex + 1}
            onChange={e => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              gotoPage(page);
            }}>
            {pageCount > PAGE_GROUP_SIZE
              ? pageGroups(pageCount).map(({ start, end }) => (
                <optgroup key={start} label={`Pages ${start}–${end}`}>
                  {pageRange(start, end).map(renderPageOption)}
                </optgroup>
              ))
              : pageRange(1, pageCount).map(renderPageOption)}
          </select>
        )}
        <button type="button" className="page-link" aria-label="Next page" onClick={() => nextPage()} disabled={!canNextPage}>Next {'>'}</button>
      </li>
      <li className="pagination__size">
        <fieldset className="page-size">
          <legend className="visually-hidden">Rows per page</legend>
          <span className="page-size__legend" aria-hidden="true">Rows per page</span>
          {PAGE_SIZES.map(size => (
            <label key={size} className="page-size__option">
              <input
                type="radio"
                className="page-size__input"
                name={`page-size-${groupId}`}
                value={size}
                checked={pageSize === size}
                onChange={() => setPageSize(size)}
              />
              <span className="page-size__label">{size}</span>
            </label>
          ))}
        </fieldset>
      </li>
    </ul>
  );
};

PaginationTableHeader.propTypes = {
  canPreviousPage: PropTypes.bool,
  canNextPage: PropTypes.bool,
  pageOptions: PropTypes.array,
  pageCount: PropTypes.number,
  gotoPage: PropTypes.func,
  nextPage: PropTypes.func,
  previousPage: PropTypes.func,
  setPageSize: PropTypes.func,
  pageIndex: PropTypes.number,
  pageSize: PropTypes.number
};

export default PaginationTableHeader;
