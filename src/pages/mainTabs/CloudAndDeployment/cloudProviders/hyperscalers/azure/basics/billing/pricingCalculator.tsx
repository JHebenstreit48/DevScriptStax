import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PricingCalculator = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/billing/pricingCalculator';

  return (
    <>
      <PageLayout>
        <PageTitle title="Pricing Calculator" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PricingCalculator;
