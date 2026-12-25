import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FunctionsServerless = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/deployment/functionsServerless';

  return (
    <>
      <PageLayout>
        <PageTitle title="Functions (Serverless)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FunctionsServerless;
