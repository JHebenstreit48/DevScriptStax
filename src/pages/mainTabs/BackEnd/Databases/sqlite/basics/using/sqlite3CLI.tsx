import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Sqlite3CLI = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/using/sqlite3CLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="sqlite3 CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Sqlite3CLI;
