import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ClientVsServer = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/basics/scopes/clientVsServer';

  return (
    <>
      <PageLayout>
        <PageTitle title="Client vs Server" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ClientVsServer;
