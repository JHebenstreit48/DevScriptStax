import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ECS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/basics/coreServices/ecs';

  return (
    <>
      <PageLayout>
        <PageTitle title="ECS (Elastic Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ECS;
