import {Navigate} from 'react-router-dom';

const withAuthentication = (Component, role = null) => {
    const Wrapper = (props) => {
      const isAuthenticated = localStorage.AUTH_TOKEN && localStorage.AUTH_ROLE ? true : false;

      if (!isAuthenticated) {
        return <Navigate to="/login" />;
      }

      // Un usager qui n'a pas le bon rôle retourne à sa propre page
      if (role && localStorage.AUTH_ROLE !== role) {
        return <Navigate to={localStorage.AUTH_ROLE === "admin" ? "/admin" : "/chambres"} />;
      }

      return <Component {...props} />;
    };
    return Wrapper;
  };

  export default withAuthentication;
