import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CodeCoverage = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/phpunit/advanced/coverageQuality/codeCoverage';

  return (
    <>
      <PageLayout>
        <PageTitle title="Code Coverage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CodeCoverage;
