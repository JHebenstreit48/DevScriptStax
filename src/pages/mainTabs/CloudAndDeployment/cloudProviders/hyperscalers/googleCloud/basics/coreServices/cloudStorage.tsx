import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CloudStorage = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/coreServices/cloudStorage';

  return (
    <>
      <PageLayout>
        <PageTitle title="Cloud Storage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CloudStorage;
