import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Integration = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/testing/environments/integration';

  return (
    <>
      <PageLayout>
        <PageTitle title="Integration (Testcontainers/Docker)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Integration;
