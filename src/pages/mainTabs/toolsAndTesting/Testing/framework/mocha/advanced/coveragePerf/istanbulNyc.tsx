import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IstanbulNyc = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/advanced/coveragePerf/istanbulNyc';

  return (
    <>
      <PageLayout>
        <PageTitle title="Istanbul/nyc" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IstanbulNyc;
