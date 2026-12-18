import React, { useLayoutEffect } from 'react';
import { useDispatch } from 'react-redux';
import { deleteToken } from '../../actions';
import _config from '../../config/config';

const { basepath } = _config;

export const Logout = () => {
  const dispatch = useDispatch();

  const authPath = `${basepath}`.endsWith('/') ? `${basepath}auth` : `${basepath}/auth`;

  useLayoutEffect(() => {
    dispatch(deleteToken());
    window.location.assign(authPath);
    return undefined;
  }, [dispatch, authPath]);

  // Shown while the browser leaves the page, so the page is never empty (heading + a way out).
  return (
    <div className='page__component' role='status'>
      <h1 className='heading--xlarge'>Signing out</h1>
      <p>You are being signed out of Earthdata Pub. <a href={authPath}>Go to the sign-in page</a>.</p>
    </div>
  );
};
