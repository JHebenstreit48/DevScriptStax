import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const EXPLAINPlans = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/indexesOptimization/explainPlans';

  return (
    <>
      <PageLayout>
        <PageTitle title="EXPLAIN & Plans" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default EXPLAINPlans;
