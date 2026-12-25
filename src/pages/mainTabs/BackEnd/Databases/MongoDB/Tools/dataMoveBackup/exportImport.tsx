import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ExportImport = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/Tools/dataMoveBackup/exportImport';

  return (
    <>
      <PageLayout>
        <PageTitle title="Export & Import" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ExportImport;
