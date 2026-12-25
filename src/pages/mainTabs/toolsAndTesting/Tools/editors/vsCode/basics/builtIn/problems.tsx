import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Problems = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/basics/builtIn/problems';

  return (
    <>
      <PageLayout>
        <PageTitle title="Problems Panel" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Problems;
