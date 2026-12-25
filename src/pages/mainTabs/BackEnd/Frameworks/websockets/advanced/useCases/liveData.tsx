import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LiveData = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/useCases/liveData';

  return (
    <>
      <PageLayout>
        <PageTitle title="Live Data Feeds" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LiveData;
