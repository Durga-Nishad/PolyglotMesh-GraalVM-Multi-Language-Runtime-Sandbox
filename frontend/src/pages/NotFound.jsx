import { Link } from 'react-router-dom';
import { EmptyState } from '../components/common/Feedback';
import { usePageTitle } from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <div className="page">
      <EmptyState
        title="That page does not exist"
        text="The address may be mistyped, or the page may have moved. Use the menu above, or go back to the start."
        action={
          <Link to="/" className="btn btn--primary">
            Back to Home
          </Link>
        }
      />
    </div>
  );
}
