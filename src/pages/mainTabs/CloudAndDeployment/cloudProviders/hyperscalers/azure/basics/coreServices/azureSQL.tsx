import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AzureSQL = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/coreServices/azureSQL';

  return (
    <>
      <PageLayout>
        <PageTitle title="Azure SQL" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AzureSQL;
