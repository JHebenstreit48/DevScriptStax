import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DOKS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/kubernetes/doks';

  return (
    <>
      <PageLayout>
        <PageTitle title="DOKS (Kubernetes)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DOKS;
