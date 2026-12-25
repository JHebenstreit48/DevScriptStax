import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ANALYZEAndStats = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/indexesAndPlanning/analyzeAndStats';

  return (
    <>
      <PageLayout>
        <PageTitle title="ANALYZE & Stats" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ANALYZEAndStats;
