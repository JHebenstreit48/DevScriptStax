import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MarketplaceApps = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/advanced/deployment/marketplaceApps';

  return (
    <>
      <PageLayout>
        <PageTitle title="Marketplace Apps" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MarketplaceApps;
