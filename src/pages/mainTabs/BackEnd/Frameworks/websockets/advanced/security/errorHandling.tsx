import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ErrorHandling = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/security/errorHandling';

  return (
    <>
      <PageLayout>
        <PageTitle title="Error Handling & Reconnects" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ErrorHandling;
