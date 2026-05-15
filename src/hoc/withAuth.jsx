import { useAuth } from "../store/useAuth";

const withAuth = (Component) => {

  return (props) => {
    const { user } = useAuth();

    if (!user) {
      return <p>Please login first</p>;
    }

    return <Component {...props} />;
  };
};

export default withAuth;