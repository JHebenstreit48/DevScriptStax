import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RemoteSSH = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/editors/vsCode/advanced/remote/remoteSSH';

  return (
    <>
      <PageLayout>
        <PageTitle title="Remote SSH" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RemoteSSH;
