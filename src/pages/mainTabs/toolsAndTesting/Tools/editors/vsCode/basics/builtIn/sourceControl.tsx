import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SourceControl = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/builtIn/sourceControl';

  return (
    <>
      <PageLayout>
        <PageTitle title="Source Control View" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SourceControl;
