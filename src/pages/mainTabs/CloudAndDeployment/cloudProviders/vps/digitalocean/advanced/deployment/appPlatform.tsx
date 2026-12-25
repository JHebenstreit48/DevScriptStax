import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AppPlatform = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/deployment/appPlatform';

  return (
    <>
      <PageLayout>
        <PageTitle title="App Platform" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AppPlatform;
