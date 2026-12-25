import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Java = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/implementation/java';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSockets in Java" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Java;
