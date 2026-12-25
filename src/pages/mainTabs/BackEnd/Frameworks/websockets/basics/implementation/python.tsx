import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Python = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/basics/implementation/python';

  return (
    <>
      <PageLayout>
        <PageTitle title="WebSockets in Python" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Python;
