import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WebSocketsVsHTTP = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/fundamentals/websocketsVsHTTP';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSockets vs HTTP" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WebSocketsVsHTTP;
