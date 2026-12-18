'use strict';

import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { openFeedbackForm } from '../../utils/feedback';

class Footer extends React.Component {
  constructor () {
    super();
    this.displayName = 'Footer';
  }

  render () {
    const { authenticated } = this.props.api;
    const { warning, versionNumber } = this.props.apiVersion;

    let versionWarning;
    if (warning) { versionWarning = <h2 className='api__warning'><span className="warning-icon"></span>Warning: { warning }</h2>; }

    return (
      <footer className="mt-auto">
        <div className="container">
          <div className='api__summary'>
            { authenticated &&
              <h2 className='api__version'>Earthdata Pub API Version: { versionNumber }</h2>
            }
            { versionWarning }
          </div>
          <div>
            <ul className="footer-links">
              <li>NASA Official: Doug Newman</li>
              <li><a href="https://www.nasa.gov/FOIA/index.html">FOIA</a></li>
              <li><a href="https://www.nasa.gov/about/highlights/HP_Privacy.html">NASA Privacy Policy</a></li>
              <li><a href="https://www.usa.gov/">USA.gov</a></li>
              <li><Link to="/sitemap">Sitemap</Link></li>
              <li>
                <a
                  href="#"
                  onClick={openFeedbackForm}
                  aria-label="Send feedback using Feedback form">
                  Feedback
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    );
  }
}

Footer.propTypes = {
  api: PropTypes.object,
  apiVersion: PropTypes.object
};

export default Footer;
