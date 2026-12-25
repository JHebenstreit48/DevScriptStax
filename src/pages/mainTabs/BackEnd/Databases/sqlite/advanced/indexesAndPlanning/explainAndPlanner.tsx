import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EXPLAINAndPlanner = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/indexesAndPlanning/explainAndPlanner';

  return (
    <>
      <PageLayout>
        <PageTitle title="EXPLAIN & Planner" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EXPLAINAndPlanner;
