'use strict';
import React from 'react';
import { Link } from 'react-router-dom';

const sections = [
  ['Dashboard', '/'],
  ['Requests', '/requests'],
  ['Workflows', '/workflows'],
  ['Metrics', '/metrics'],
  ['Users', '/users'],
  ['Groups', '/groups'],
  ['Roles', '/roles'],
  ['Conversations', '/conversations'],
  ['Forms', '/forms']
];

const Sitemap = () => (
  <div className='page__component'>
    <section className='page__section page__section__header-wrapper'>
      <h1 className='heading--large'>Sitemap</h1>
      <p>Each main section of Earthdata Pub is listed here. Open a section to reach the records in it.</p>
      <ul>
        {sections.map(([label, path]) => (
          <li key={path}><Link to={path}>{label}</Link></li>
        ))}
        <li><a href='/getting_started'>Getting Started</a></li>
        <li><a href='/data_publication_guidelines'>Data Publication Guidelines</a></li>
      </ul>
    </section>
  </div>
);

export default Sitemap;
