import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ManagedIdentities = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/iam/managedIdentities';

  return (
    <>
      <PageLayout>
        <PageTitle title="Managed Identities" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ManagedIdentities;
