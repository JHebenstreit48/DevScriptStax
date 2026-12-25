import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CRUD = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/sqlBasics/crud';

  return (
    <>
      <PageLayout>
        <PageTitle title="CRUD" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CRUD;
