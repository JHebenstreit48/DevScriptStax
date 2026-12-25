import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MultiCursor = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/editing/multiCursor';

  return (
    <>
      <PageLayout>
        <PageTitle title="Multi-cursor" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MultiCursor;
