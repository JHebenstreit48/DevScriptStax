import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Tables = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Basics/sqlBasics/tables';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tables" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Tables;
