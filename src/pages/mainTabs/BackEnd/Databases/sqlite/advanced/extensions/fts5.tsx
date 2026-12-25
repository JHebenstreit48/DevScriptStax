import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FTS5 = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/extensions/fts5';

  return (
    <>
      <PageLayout>
        <PageTitle title="FTS5" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FTS5;
