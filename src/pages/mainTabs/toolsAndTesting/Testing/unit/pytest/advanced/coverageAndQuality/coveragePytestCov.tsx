import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CoveragePytestCov = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/advanced/coverageAndQuality/coveragePytestCov';

  return (
    <>
      <PageLayout>
        <PageTitle title="Coverage (pytest-cov)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CoveragePytestCov;
