import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudObjectStorage = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/coreServices/cloudObjectStorage';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Object Storage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudObjectStorage;
