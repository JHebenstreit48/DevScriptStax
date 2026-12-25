import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AggregationsGROUPBY = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/querying/aggregationsGROUPBY';

  return (
    <>
      <PageLayout>
        <PageTitle title="Aggregations & GROUP BY" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AggregationsGROUPBY;
