import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FixturesBasics = () => {
  const markdownFilePath = 'toolsAndTesting/Testing/unit/pytest/basics/coreConcepts/fixturesBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Fixtures (Basics)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FixturesBasics;
