import ErrorPageLayout from './ErrorPageLayout.jsx';

const NotFoundPage = () => (
  <ErrorPageLayout
    code="404"
    badgeText="Retrieval error: index not found"
    title="No relevant context found"
    message="We couldn't find anything matching that query in the knowledge index. The page you're looking for may have been moved, or doesn't exist."
    ctaText="Return to chat"
    ctaTo="/chat"
  />
);

export default NotFoundPage;
