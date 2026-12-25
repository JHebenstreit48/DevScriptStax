import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TablesAndSchema = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/sqlBasics/tablesAndSchema';

  return (
    <>
      <PageLayout>
        <PageTitle title="Tables & Schema" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TablesAndSchema;
