import { useAuth } from "../store/useAuth";

const withRole = (allowedRole) => (Component) => {
  return (props) => {
    const { role } = useAuth();

    if (role !== allowedRole) {
      return <p>Access denied</p>;
    }

    return <Component {...props} />;
  };
};

export default withRole;