import ErrorPageLayout from './ErrorPageLayout.jsx';

const ServerErrorPage = () => (
  <ErrorPageLayout
    code="500"
    badgeText="Pipeline error: generation failed"
    title="Something broke on our end"
    message="The retrieval-augmented generation pipeline hit an unexpected error while processing your request. Our team has been notified — please try again shortly."
    ctaText="Return to chat"
    ctaTo="/chat"
  />
);

export default ServerErrorPage;
