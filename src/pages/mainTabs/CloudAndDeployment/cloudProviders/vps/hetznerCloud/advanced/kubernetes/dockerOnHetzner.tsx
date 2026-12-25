import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DockerOnHetzner = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/kubernetes/dockerOnHetzner';

  return (
    <>
      <PageLayout>
        <PageTitle title="Docker on Hetzner" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DockerOnHetzner;
