import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SuitesCases = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/framework/mocha/basics/authoring/suitesCases';

  return (
    <>
      <PageLayout>
        <PageTitle title="Suites & Cases" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SuitesCases;
