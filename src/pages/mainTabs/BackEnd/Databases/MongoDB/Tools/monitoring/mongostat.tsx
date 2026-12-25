import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Mongostat = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/Tools/monitoring/mongostat';

  return (
    <>
      <PageLayout>
        <PageTitle title="Realtime Metrics (mongostat)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Mongostat;
