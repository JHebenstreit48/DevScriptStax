import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WhySQLite = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/fundamentals/whySQLite';

  return (
    <>
      <PageLayout>
        <PageTitle title="Why SQLite?" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WhySQLite;
