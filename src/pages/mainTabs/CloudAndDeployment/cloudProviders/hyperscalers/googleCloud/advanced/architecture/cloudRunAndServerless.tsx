import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudRunAndServerless = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture/cloudRunAndServerless';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Run & Serverless" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudRunAndServerless;
