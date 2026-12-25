import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PortalOverview = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/fundamentals/portalOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Portal Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PortalOverview;
