import ErrorPageLayout from './ErrorPageLayout.jsx';

const ServiceUnavailablePage = () => (
  <ErrorPageLayout
    code="503"
    badgeText="Index offline: service unavailable"
    title="RAGCHATBOT is temporarily unavailable"
    message="The vector index or backend service is currently offline for maintenance or scaling. Please check back in a few minutes."
    ctaText="Return to chat"
    ctaTo="/chat"
  />
);

export default ServiceUnavailablePage;
