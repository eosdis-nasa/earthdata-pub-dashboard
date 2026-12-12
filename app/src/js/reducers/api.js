'use strict';
import { jwtDecode } from 'jwt-decode';
import { set } from 'object-path';
import { loadToken, saveToken, deleteToken } from '../utils/auth';

import {
  DELETE_TOKEN,
  LOGIN,
  LOGIN_ERROR,
  CLEAR_LOGIN_ERROR,
  FETCH_TOKEN,
  FETCH_TOKEN_INFLIGHT,
  FETCH_TOKEN_ERROR,
  SET_TOKEN
} from '../actions/types';
import { createReducer } from '@reduxjs/toolkit';

function getExpiration (token) {
  const decoded = jwtDecode(token);
  if (decoded && decoded.exp) {
    return decoded.exp;
  }
  return 0;
}

// TODO - Consider removing this function. The main concern here is that it makes searching for privileges more difficult.
// For example, a search like 'NOTE_ADDUSER' and 'REQUEST_ADDUSER' are now both generalized as ...includes('ADDUSER')
function reducePrivileges (user) {
  const list = Array.isArray(user && user.user_privileges) ? user.user_privileges : [];
  const privileges = list.reduce((acc, privilege) => {
    // Split the privilege into entity and action by the first underscore
    // ex. REQUEST_REVIEW -> ['REQUEST', 'REVIEW']
    // ex. REQUEST_REVIEW_MANAGER -> ['REQUEST', 'REVIEW_MANAGER']
    const [entity, action] = privilege.split(/_(.+)/);

    if (!acc[entity]) {
      acc[entity] = [action || '-'];
    } else {
      acc[entity].push(action);
    }
    return acc;
  }, {});

  return privileges;
}

export const initialState = (() => {
  const { token, user } = loadToken();
  const expiration = token ? getExpiration(token) : 0;
  const currentTime = Math.floor(Date.now() / 1000);
  const expired = expiration < currentTime;
  const usable = !expired && token && user && user.authenticated && Array.isArray(user.user_privileges);
  return {
    authenticated: Boolean(usable),
    inflight: false,
    error: null,
    authInvalidNotification: false,
    tokens: {
      error: null,
      inflight: false,
      token: token,
      expiration: expiration,
      userName: usable ? user.name : '',
      userId: usable ? user.id : '',
      user: usable ? user : '',
      roles: usable ? user.user_roles : [],
      groups: usable ? user.user_groups : [],
      privileges: usable ? reducePrivileges(user) : {}
    }
  };
})();

export default createReducer(initialState, {
  [DELETE_TOKEN]: (state) => {
    deleteToken();
    set(state, 'authenticated', false);
    set(state, 'inflight', false);
    set(state, 'tokens.token', null);
    set(state, 'tokens.expiration', 0);
    set(state, 'tokens.userName', '');
    set(state, 'tokens.userId', '');
    set(state, 'tokens.user', '');
    set(state, 'tokens.roles', []);
    set(state, 'tokens.groups', []);
    set(state, 'tokens.privileges', {});
  },
  [LOGIN]: (state, action) => {
    set(state, 'inflight', false);
  },
  [LOGIN_ERROR]: (state, action) => {
    set(state, 'error', action.error);
    set(state, 'authInvalidNotification', true);
  },
  [CLEAR_LOGIN_ERROR]: (state) => {
    set(state, 'error', null);
    set(state, 'authInvalidNotification', false);
  },
  [FETCH_TOKEN]: (state, action) => {
    const { token, user } = action.data || {};
    if (!token || !user || !Array.isArray(user.user_privileges)) {
      set(state, 'inflight', false);
      set(state, 'tokens.inflight', false);
      set(state, 'error', 'Sign-in did not return a user.');
      return;
    }
    saveToken({ token, user: { ...user, ...{ authenticated: true } } });
    set(state, 'authenticated', true);
    set(state, 'inflight', false);
    set(state, 'error', null);
    set(state, 'authInvalidNotification', false);
    set(state, 'tokens.token', action.data.token);
    set(state, 'tokens.userName', user.name);
    set(state, 'tokens.userId', user.id);
    set(state, 'tokens.user', user);
    set(state, 'tokens.roles', user.user_roles);
    set(state, 'tokens.groups', user.user_groups);
    set(state, 'tokens.privileges', reducePrivileges(user));
    set(state, 'tokens.expiration', getExpiration(action.data.token));
    set(state, 'tokens.inflight', false);
  },
  [FETCH_TOKEN_INFLIGHT]: (state) => {
    set(state, 'inflight', true);
    set(state, 'tokens.inflight', true);
  },
  [FETCH_TOKEN_ERROR]: (state, action) => {
    set(state, 'tokens.error', action.error);
    set(state, 'tokens.inflight', false);
    set(state, 'inflight', false);
  },
  [SET_TOKEN]: (state, action) => {
    set(state, 'tokens.token', action.token);
  }
});
