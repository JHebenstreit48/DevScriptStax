import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DevContainers = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/remote/devContainers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Dev Containers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DevContainers;
