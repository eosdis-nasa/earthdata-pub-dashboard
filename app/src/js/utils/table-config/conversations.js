'use strict';
import React from 'react';
import { Link } from 'react-router-dom';
import { RequestTypeTag } from '../request-type';
export const getTableColumns = (requestsList) => { 
  return [
  {
    Header: 'Subject',
    accessor: (row) => {
      const matchedRequest = requestsList?.find(
        (req) => req.id === row.subject.split('Request ID ')[1]
      );
      const name = matchedRequest?.name
        ?? (matchedRequest?.initiator?.name
          ? `Request Initialized by ${matchedRequest.initiator.name}`
          : row.subject);
      return (
        <div className='flex__column'>
          {matchedRequest && (
            <span className='request-name'>
              <RequestTypeTag workflowName={matchedRequest.workflow_name} workflow={matchedRequest.workflow} />
              <Link className='link--no-underline' to={`/conversations/id/${row.id}`}>
                {name}
              </Link>
            </span>
          )}
        </div>
      );
    },
    id: 'conversation_subject'
  },
  {
    Header: 'Last Change',
    accessor: (row) => row.last_change,
    id: 'changed_date'
  },
  {
    Header: 'Created At',
    accessor: (row) => row.created_at,
    id: 'creation_date'
  }
];
};
