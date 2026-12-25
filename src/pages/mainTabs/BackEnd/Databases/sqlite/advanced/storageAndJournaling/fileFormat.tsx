import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const FileFormat = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/storageAndJournaling/fileFormat';

  return (
    <>
      <PageLayout>
        <PageTitle title="File Format" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default FileFormat;
