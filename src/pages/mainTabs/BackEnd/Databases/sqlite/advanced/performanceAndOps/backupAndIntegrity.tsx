import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BackupAndIntegrity = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/performanceAndOps/backupAndIntegrity';

  return (
    <>
      <PageLayout>
        <PageTitle title="Backup & Integrity" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BackupAndIntegrity;
