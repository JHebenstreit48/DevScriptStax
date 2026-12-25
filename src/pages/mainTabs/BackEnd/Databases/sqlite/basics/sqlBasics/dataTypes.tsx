import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DataTypes = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/basics/sqlBasics/dataTypes';

  return (
    <>
      <PageLayout>
        <PageTitle title="Data Types" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DataTypes;
