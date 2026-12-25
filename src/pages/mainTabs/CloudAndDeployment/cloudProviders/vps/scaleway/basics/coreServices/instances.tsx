import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Instances = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/basics/coreServices/instances';

  return (
    <>
      <PageLayout>
        <PageTitle title="Instances (Compute)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Instances;
