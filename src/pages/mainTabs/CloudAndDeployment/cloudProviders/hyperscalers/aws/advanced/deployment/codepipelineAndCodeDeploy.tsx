import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CodePipelineAndCodeDeploy = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/deployment/codepipelineAndCodeDeploy';

  return (
    <>
      <PageLayout>
        <PageTitle title="CodePipeline & CodeDeploy" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CodePipelineAndCodeDeploy;
