import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ComputeEngine = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/computeEngine';

  return (
    <>
      <PageLayout>
        <PageTitle title="Compute Engine" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ComputeEngine;
