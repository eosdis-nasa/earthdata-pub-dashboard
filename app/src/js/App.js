'use strict';
import React, { Component, lazy, Suspense } from 'react';
import { Provider } from 'react-redux';
import ourConfigureStore, { history } from './store/configureStore';
import { Route, Redirect, Switch, useHistory } from 'react-router-dom';
import { ConnectedRouter } from 'connected-react-router';

//  Fontawesome Icons Library
import { library, dom } from '@fortawesome/fontawesome-svg-core';
import { faSignOutAlt, faSearch, faSync, faRedo, faPlus, faInfoCircle, faTimesCircle, faSave, faCalendar, faExpand, faCompress, faClock, faCaretDown, faChevronDown, faSort, faSortDown, faSortUp, faArrowAltCircleLeft, faArrowAltCircleRight, faArrowAltCircleDown, faArrowAltCircleUp, faArrowRight, faCopy, faEdit, faArchive, faLaptopCode, faServer, faHdd, faExternalLinkSquareAlt, faToggleOn, faToggleOff, faExclamationTriangle, faCoins, faCheckCircle, faCircle } from '@fortawesome/free-solid-svg-icons';

// Authorization & Error Handling
import Error from './components/error';
import NotFound from './components/404';
import Auth from './components/Auth';
import BrandLoading from './components/BrandLoading';
import { pathAfterLogin } from './utils/auth';

// Components
import Home from './components/home';
import Main from '../js/main';
import Requests from './components/Requests';
const Users = lazy(() => import('./components/Users'));
const Groups = lazy(() => import('./components/Groups'));
const Forms = lazy(() => import('./components/Forms'));
const Input = lazy(() => import('./components/Input'));
const Sections = lazy(() => import('./components/Sections'));
const Questions = lazy(() => import('./components/Questions'));
import Workflows from './components/Workflows';
const Metrics = lazy(() => import('./components/Metrics'));
const Roles = lazy(() => import('./components/Roles'));
const Conversations = lazy(() => import('./components/Conversations'));
import Rules from './components/Rules';
const Modules = lazy(() => import('./components/Modules'));
const TestApi = lazy(() => import('./components/testApi'));
import Upload from './components/DataUpload';
const FormRequest = lazy(() => import('./components/FormRequest'));
const FormQuestions = lazy(() => import('./components/FormQuestions'));
const Download = lazy(() => import('./components/DataDownload'));
const Steps = lazy(() => import('./components/Steps'));
import config from './config';
import OverviewApp from './components/Help/app';
import Tophat2 from './components/Tophat/top_hat';
import ErrorBoundary from './components/Errors/ErrorBoundary';
import { Logout } from './components/Logout';
import StatusBanner from './components/StatusBanner/status_banner';
import AuthInvalidModal from './components/AuthInvalidModal';
import { titleForPath } from './utils/page-title';
import Sitemap from './components/Sitemap/sitemap';


library.add(faSignOutAlt, faSearch, faSync, faRedo, faPlus, faInfoCircle, faTimesCircle, faSave, faCalendar, faExpand, faCompress, faClock, faCaretDown, faSort, faChevronDown, faSortDown, faSortUp, faArrowAltCircleLeft, faArrowAltCircleRight, faArrowAltCircleDown, faArrowAltCircleUp, faArrowRight, faCopy, faEdit, faArchive, faLaptopCode, faServer, faHdd, faExternalLinkSquareAlt, faToggleOn, faToggleOff, faExclamationTriangle, faCoins, faCheckCircle, faCircle);
dom.watch();

console.log.apply(console, config.consoleMessage);
console.log('Environment', config.environment);
let check = false;
(function (a) { if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true; })(navigator.userAgent || navigator.vendor || window.opera);
localStorage.setItem('mobile', check);

import { useEffect } from 'react';

const MainRoutes = ({ activeRoute }) => {
  const history = useHistory();

  const routes = [
    { path: '/', component: Home, exact: true },
    { path: '/sitemap', component: Sitemap, exact: true },
    { path: '/error', component: Error },
    { path: '/404', component: NotFound },
    { path: '/requests', component: Requests },
    { path: '/forms', component: Forms },
    { path: '/inputs', component: Input },
    { path: '/sections', component: Sections },
    { path: '/daac/assignment', component: FormRequest },
    { path: '/form/questions/:id', component: FormQuestions },
    { path: '/questions', component: Questions },
    { path: '/users', component: Users },
    { path: '/groups', component: Groups },
    { path: '/workflows', component: Workflows },
    { path: '/metrics', component: Metrics },
    { path: '/roles', component: Roles },
    { path: '/conversations/', component: Conversations },
    { path: '/rules', component: Rules },
    { path: '/modules', component: Modules },
    { path: '/upload', component: Upload },
    { path: '/test-api', component: TestApi },
    { path: '/steps', component: Steps },
    { path: '/download', component: Download },
    { path: '/logout', component: Logout }
  ];

  const path = history.location.pathname;
  const search = history.location.search || '';
  const current = `${path}${search}`;
  let target = activeRoute && activeRoute.startsWith('/') && !activeRoute.startsWith('//') ? activeRoute : current;
  // A path-only target must not drop ?requestId and &step when the path already matches.
  if (search && target === path) target = current;
  const moving = target !== current;

  useEffect(() => {
    if (moving) history.replace(target);
    localStorage.removeItem('redirectAfterLogin');
  }, [moving, target, history]);

  if (moving) {
    return (
      <Main path='/'>
        <BrandLoading />
      </Main>
    );
  }

  return (
    <Main path='/'>
      <Switch>
        {routes.map(route => (
          <Route
            key={route.path}
            exact={route.exact || false}
            path={route.path}
            component={route.component}
          />
        ))}
        <Route component={Error} />
      </Switch>
    </Main>
  );
};

// generate the root App Component
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentPath: window.location.pathname,  // Store current path in state
    };
    this.store = ourConfigureStore({});
    this.isLoggedIn = this.isLoggedIn.bind(this);
  }

  componentDidMount() {
    document.title = titleForPath(window.location.pathname);
    // Listen for route changes
    this.unlisten = history.listen((location) => {
      this.setState({ currentPath: location.pathname });  // Update state on path change
      document.title = titleForPath(location.pathname);
    });
  }

  componentWillUnmount() {
    if (this.unlisten) this.unlisten();  // Clean up listener
  }

  isLoggedIn() {
    return this.store.getState().api.authenticated;
  }

  render() {
    const url = window.location.href;
    const parts = url.split("/").filter((part, index) => index !== 0 && part !== ""); 
    
    let pathValue = parts.length > 1 
    ? parts[1] && (["getting_started", "data_publication_guidelines", "getting-started", "data-publication-guidelines", "help"].some(prefix => parts[1].startsWith(prefix)) ? parts[1] : false) 
    : 'help';

    if (
      parts[0].includes("localhost") && 
      (!parts[1] || 
      (parts[1] !== 'help' && 
      !["getting_started", "data_publication_guidelines", "getting-started", "data-publication-guidelines", "dashboard"].some(prefix => parts[1]?.startsWith(prefix))))
    ) {
      pathValue = false;
    }
    
    return (
      <div className="routes">
        <nav aria-label="Skip links"><a className="skip-link" href="#main-content">Skip to main content</a></nav>
        <Provider store={this.store}>
          <ConnectedRouter history={history}>
            <Suspense fallback={<BrandLoading />}>
              <Tophat2 />
              <StatusBanner />
              <ErrorBoundary>
                <AuthInvalidModal />
                <Switch>
                <Redirect exact from='/login' to='/auth' />
                {/* Help pages link to /dashboard; when the app is served at the root (local dev) that path is the dashboard home. */}
                <Redirect exact from='/dashboard' to='/' />
                {/* Help URLs use underscores: the API Gateway only routes /getting_started and /data_publication_guidelines.
                    Hyphenated links handed out earlier are sent to the underscore form (keeps the #section). */}
                <Route
                  exact
                  path={['/getting-started', '/data-publication-guidelines']}
                  render={({ location }) => (
                    <Redirect to={{ ...location, pathname: location.pathname.replace(/-/g, '_') }} />
                  )}
                />
                <Route path='/auth' component={Auth} />
                <Route path='/error' component={Error} />

                {pathValue && (
                  <Route path="/" render={() => <OverviewApp keyword={pathValue}/>} />
                )}

                <Route
              path='/' 
                  render={(props) => {
                    if (this.isLoggedIn()) {
                  const here = `${history.location.pathname}${history.location.search || ''}`;
                  const redirect = pathAfterLogin(localStorage.getItem('redirectAfterLogin')) || here || '/';
                      return <MainRoutes activeRoute={redirect} />;
                    } else {
                  // Store the intended URL in localStorage before redirecting to auth
                      const { pathname, search } = props.location;
                  // Check if search is not empty or null, then ppend it to pathname
                  const fullPath = search && search !== "" ? `${pathname}${search}` : pathname;
                  const returnPath = pathAfterLogin(fullPath);
                  if (returnPath) localStorage.setItem('redirectAfterLogin', returnPath);
                  return <Redirect to='/auth' />;
                    }
                  }}
                />
                </Switch>
              </ErrorBoundary>
            </Suspense>
          </ConnectedRouter>
        </Provider>
      </div>
    );
  }
}

export default App;
