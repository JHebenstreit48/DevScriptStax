import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NodeJs = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/using/nodeJs';

  return (
    <>
      <PageLayout>
        <PageTitle title="Node.js" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NodeJs;
