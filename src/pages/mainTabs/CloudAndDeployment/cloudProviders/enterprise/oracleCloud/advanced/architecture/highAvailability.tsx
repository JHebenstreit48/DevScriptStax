import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HighAvailability = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/architecture/highAvailability';

  return (
    <>
      <PageLayout>
        <PageTitle title="High Availability & Fault Domains" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HighAvailability;
