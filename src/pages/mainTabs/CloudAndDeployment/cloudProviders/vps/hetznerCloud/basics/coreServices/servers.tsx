import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Servers = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/coreServices/servers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Servers (Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Servers;
