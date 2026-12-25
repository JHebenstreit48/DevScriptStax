import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DockerOnLinode = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/advanced/kubernetes/dockerOnLinode';

  return (
    <>
      <PageLayout>
        <PageTitle title="Docker on Linode" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DockerOnLinode;
