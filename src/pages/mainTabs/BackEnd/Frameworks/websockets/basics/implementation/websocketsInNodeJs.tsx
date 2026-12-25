import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const WebSocketsInNodeJs = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/implementation/websocketsInNodeJs';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSockets in Node.js" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default WebSocketsInNodeJs;
