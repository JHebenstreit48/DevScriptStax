import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ManagedDatabases = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/basics/coreServices/managedDatabases';

  return (
    <>
      <PageLayout>
        <PageTitle title="Managed Databases" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ManagedDatabases;
