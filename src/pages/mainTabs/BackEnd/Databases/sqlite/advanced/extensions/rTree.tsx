import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RTree = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/extensions/rTree';

  return (
    <>
      <PageLayout>
        <PageTitle title="R*Tree" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RTree;
