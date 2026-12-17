'use strict';
import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Link, withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import Breadcrumbs from '../Breadcrumbs/Breadcrumbs';
import ErrorReport from '../Errors/report';

const breadcrumbConfig = [
  {
    label: 'Dashboard Home',
    href: '/'
  },
  {
    label: 'Modules',
    active: true
  }
];

const ModulesMenu = ({ dispatch, modules }) => {
  const items = Array.isArray(modules?.list?.data) ? modules.list.data : [];
  return (
    <div className='page__content--shortened'>
      <div className='page__component'>
        <div className='page__section page__section__controls'>
          <Breadcrumbs config={breadcrumbConfig} />
        </div>
        <section className='page__section'>
          <div className='heading__wrapper--border'>
            <h2 className='heading--medium heading--shared-content with-description'>Modules <span className='num--title'>{items.length}</span></h2>
          </div>
          {modules?.list?.error ? <ErrorReport report={modules.list.error} /> : null}
          <div>
            <ul>
              { items.map(module => (
                <li key={module.id}>
                  <Link to={`/modules/${module.short_name}`} title="View your modules">
                    {module.long_name}
                  </Link>
                </li>
              )) }
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

ModulesMenu.propTypes = {
  dispatch: PropTypes.func,
  modules: PropTypes.object
};

export default withRouter(connect(
  (state) => ({ modules: state.modules })
)(ModulesMenu));
