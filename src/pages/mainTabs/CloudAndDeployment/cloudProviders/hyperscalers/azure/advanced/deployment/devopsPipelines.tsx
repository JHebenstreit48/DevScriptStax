import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DevOpsPipelines = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/deployment/devopsPipelines';

  return (
    <>
      <PageLayout>
        <PageTitle title="Azure DevOps Pipelines" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DevOpsPipelines;
