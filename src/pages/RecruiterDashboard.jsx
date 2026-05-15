import withAuth from "../hoc/withAuth";
import withRole from "../hoc/withRole";

function RecruiterDashboard() {
  return <div>Recruiter Dashboard</div>;
}

export default withAuth(withRole("recruiter")(RecruiterDashboard));
