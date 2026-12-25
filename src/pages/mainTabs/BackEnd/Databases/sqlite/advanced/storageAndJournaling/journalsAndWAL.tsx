import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JournalsAndWAL = () => {
  const markdownFilePath = 'BackEnd/Databases/sqlite/advanced/storageAndJournaling/journalsAndWAL';

  return (
    <>
      <PageLayout>
        <PageTitle title="Journals & WAL" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JournalsAndWAL;
