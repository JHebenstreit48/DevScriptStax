import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PRAGMAsAndTuning = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/performanceAndOps/pragmasAndTuning';

  return (
    <>
      <PageLayout>
        <PageTitle title="PRAGMAs & Tuning" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PRAGMAsAndTuning;
