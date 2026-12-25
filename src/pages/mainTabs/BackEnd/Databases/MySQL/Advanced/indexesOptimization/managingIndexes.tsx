import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ManagingIndexes = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/indexesOptimization/managingIndexes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Managing Indexes" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ManagingIndexes;
