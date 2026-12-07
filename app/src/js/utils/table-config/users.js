'use strict';
import React from 'react';
import { Link } from 'react-router-dom';
import { shortDateNoTimeYearFirst } from '../format';

// Default table sort compares raw characters, so "Zoe" comes before "amy".
const compareName = (rowA, rowB, columnId) => {
  const a = String(rowA.values[columnId] ?? '').trim();
  const b = String(rowB.values[columnId] ?? '').trim();
  return a.localeCompare(b, undefined, { sensitivity: 'base', numeric: true });
};

export const tableColumns = [
  {
    Header: 'Name',
    accessor: (row) => row.name,
    Cell: row => <Link to={{ pathname: `/users/id/${row.row.original.id}` }} aria-label="View your user details">{row.row.original.name}</Link>,
    id: 'name',
    sortType: compareName
  },
  {
    Header: 'Email',
    accessor: row => row.email,
    id: 'email'
  },
  {
    Header: 'Roles',
    accessor: row => row.user_roles?.join(", "),
    id: 'roles'
  },
  {
    Header: 'Groups',
    accessor: row => row.user_groups?.join(", "),
    id: 'groups'
  },
  {
    Header: 'Status',
    accessor: (row) => row.enabled,
    Cell: (row) => {
      const enabled = row.row?.original?.enabled;
      let label = 'Unknown';
      let modifier = 'unknown';
      if (enabled === true) {
        label = 'Active';
        modifier = 'enabled';
      } else if (enabled === false) {
        label = 'Disabled';
        modifier = 'disabled';
      }
      return (
        <span
          className={`status--badge status--badge__${modifier}`}
          aria-label={`User status: ${label}`}
        >
          {label}
        </span>
      );
    },
    id: 'enabled'
  },
  {
    Header: 'Registered',
    accessor: row => shortDateNoTimeYearFirst(row.registered),
    id: 'registered'
  },
  {
    Header: 'Last Login',
    accessor: row => shortDateNoTimeYearFirst(row.last_login),
    id: 'last_login'
  }
];
