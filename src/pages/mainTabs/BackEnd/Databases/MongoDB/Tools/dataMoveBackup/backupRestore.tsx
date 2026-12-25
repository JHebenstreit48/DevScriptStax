import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const BackupRestore = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/Tools/dataMoveBackup/backupRestore';

  return (
    <>
      <PageLayout>
        <PageTitle title="Backup & Restore" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default BackupRestore;
