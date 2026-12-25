import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TestCasePatterns = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/fixturesLifecycle/testcasePatterns';

  return (
    <>
      <PageLayout>
        <PageTitle title="TestCase Patterns" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TestCasePatterns;
