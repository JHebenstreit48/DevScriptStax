import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ServerlessContainers = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/advanced/serverless/serverlessContainers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Serverless Containers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ServerlessContainers;
