import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SSHAuthentication = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/Containerization/Git/Advanced/RemotePlatforms/sshAuthentication';

  return (
    <>
      <PageLayout>
        <PageTitle title="SSH Authentication" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SSHAuthentication;
