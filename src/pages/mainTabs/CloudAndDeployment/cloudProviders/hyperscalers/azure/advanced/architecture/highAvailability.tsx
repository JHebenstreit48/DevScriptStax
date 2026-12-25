import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HighAvailability = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture/highAvailability';

  return (
    <>
      <PageLayout>
        <PageTitle title="High Availability & Availability Zones" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HighAvailability;
