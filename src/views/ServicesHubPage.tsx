// ============================================================================
// VIEW: ServicesHubPage
// Focused, conversion-oriented composition of the /services hub page.
// ============================================================================

import {
  ServicesHero,
  ServicesProblemSelector,
  ServicesCoreOffers,
  ServicesGrid,
  ServicesProcess,
  ServicesBundles,
  ServicesPricingTiers,
  ServicesFAQ,
  ServicesCTA,
} from "@/components/services";

export function ServicesHubPage() {
  return (
    <>
      <ServicesHero />
      <ServicesProblemSelector />
      <ServicesCoreOffers />
      <ServicesGrid />
      <ServicesProcess />
      <ServicesBundles />
      <ServicesPricingTiers />
      <ServicesFAQ />
      <ServicesCTA />
    </>
  );
}
