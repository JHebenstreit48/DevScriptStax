import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const APIBasics = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/fundamentals/apiBasics';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSocket API Basics" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default APIBasics;
