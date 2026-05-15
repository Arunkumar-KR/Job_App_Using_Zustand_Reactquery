
import withAuth from "../hoc/withAuth";
import withRole from "../hoc/withRole";

function CandidateDashboard() {
  return <div>Candidate Dashboard</div>;
}

export default withAuth(withRole("candidate")(CandidateDashboard));
