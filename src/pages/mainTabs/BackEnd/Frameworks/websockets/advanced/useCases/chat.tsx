import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Chat = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/useCases/chat';

  return (
    <>
      <PageLayout>
        <PageTitle title="Real-Time Chat" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Chat;
