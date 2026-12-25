import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const StoredProcedures = () => {
  const markdownFilePath = 'BackEnd/Databases/MySQL/Advanced/storedPrograms/storedProcedures';

  return (
    <>
      <PageLayout>
        <PageTitle title="Stored Procedures" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default StoredProcedures;
