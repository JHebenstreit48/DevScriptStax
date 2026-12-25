import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RunAndCLI = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/basics/fundamentals/runAndCLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Run & CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RunAndCLI;
