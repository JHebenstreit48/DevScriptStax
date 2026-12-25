import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const GKE = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/architecture/gke';

  return (
    <>
      <PageLayout>
        <PageTitle title="GKE (Kubernetes Engine)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default GKE;
