import ErrorPageLayout from './ErrorPageLayout.jsx';

const ForbiddenPage = () => (
  <ErrorPageLayout
    code="403"
    badgeText="Access denied: invalid credentials"
    title="You don't have access to this context"
    message="Your API key is missing, invalid, or doesn't have permission for this resource. Authenticate with a valid key in Settings and try again."
    ctaText="Return to chat"
    ctaTo="/chat"
  />
);

export default ForbiddenPage;
