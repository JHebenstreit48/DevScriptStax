import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RunningTests = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/vitest/basics/fundamentals/runningTests';

  return (
    <>
      <PageLayout>
        <PageTitle title="Running Tests" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RunningTests;
