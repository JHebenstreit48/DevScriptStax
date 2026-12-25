import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AKS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/architecture/aks';

  return (
    <>
      <PageLayout>
        <PageTitle title="AKS (Kubernetes Service)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AKS;
