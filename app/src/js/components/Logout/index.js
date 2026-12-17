import React, { useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { deleteToken } from '../../actions';
import _config from '../../config/config';

const { basepath } = _config;

export const Logout = () => {
  const dispatch = useDispatch();

  useLayoutEffect(() => {
    dispatch(deleteToken());
    const authPath = `${basepath}`.endsWith('/') ? `${basepath}auth` : `${basepath}/auth`;
    window.location.assign(authPath);
    return undefined;
  }, [dispatch]);

  return null;
};
