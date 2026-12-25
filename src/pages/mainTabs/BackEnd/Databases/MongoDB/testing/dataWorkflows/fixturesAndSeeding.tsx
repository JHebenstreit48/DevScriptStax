import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FixturesAndSeeding = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/testing/dataWorkflows/fixturesAndSeeding';

  return (
    <>
      <PageLayout>
        <PageTitle title="Fixtures & Seeding" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FixturesAndSeeding;
