import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MemoryServer = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/testing/environments/memoryServer';

  return (
    <>
      <PageLayout>
        <PageTitle title="Unit (Memory Server)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MemoryServer;
