import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IndexBasics = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/indexesOptimization/indexBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="Index Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IndexBasics;
