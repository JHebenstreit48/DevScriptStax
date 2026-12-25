import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const IKS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/advanced/kubernetes/iks';

  return (
    <>
      <PageLayout>
        <PageTitle title="IKS (Kubernetes Service)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default IKS;
