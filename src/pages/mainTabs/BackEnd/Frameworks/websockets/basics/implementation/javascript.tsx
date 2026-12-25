import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const JavaScript = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/implementation/javascript';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSockets in JavaScript" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default JavaScript;
