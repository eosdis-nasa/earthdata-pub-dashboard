import React from 'react';
import PropTypes from 'prop-types';
import mainLogo from '../../../assets/images/nasa-logo.svg';

// When the loader is the whole page it carries the page's h1; pages that already
// have their own h1 pass nameTag='p' so there is only one.
const BrandLoading = ({ nameTag = 'h1' }) => {
  const Name = nameTag;
  return (
    <div className="brand-loading" role="status">
      <img src={mainLogo} alt="" width="110" height="92" />
      <Name className="brand-loading__name">EDPub</Name>
      <span className="brand-loading__spinner" aria-hidden="true" />
      <p className="brand-loading__status">Loading...</p>
    </div>
  );
};

BrandLoading.propTypes = {
  nameTag: PropTypes.oneOf(['h1', 'p'])
};

export default BrandLoading;
