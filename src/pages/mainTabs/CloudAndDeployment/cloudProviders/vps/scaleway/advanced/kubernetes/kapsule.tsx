import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Kapsule = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/advanced/kubernetes/kapsule';

  return (
    <>
      <PageLayout>
        <PageTitle title="Kapsule (Kubernetes)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Kapsule;
