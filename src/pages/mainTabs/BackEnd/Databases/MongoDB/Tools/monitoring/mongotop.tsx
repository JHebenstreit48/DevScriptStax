import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Mongotop = () => {
  const markdownFilePath = 'BackEnd/Databases/MongoDB/Tools/monitoring/mongotop';

  return (
    <>
      <PageLayout>
        <PageTitle title="Collection Activity (mongotop)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Mongotop;
