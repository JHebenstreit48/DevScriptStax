import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Authentication = () => {
  const markdownFilePath = 'BackEnd/Frameworks/websockets/advanced/security/authentication';

  return (
    <>
      <PageLayout>
        <PageTitle title="Authentication" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Authentication;
