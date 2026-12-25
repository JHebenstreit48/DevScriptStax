import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const QueryTuning = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/indexesOptimization/queryTuning';

  return (
    <>
      <PageLayout>
        <PageTitle title="Query Tuning" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default QueryTuning;
