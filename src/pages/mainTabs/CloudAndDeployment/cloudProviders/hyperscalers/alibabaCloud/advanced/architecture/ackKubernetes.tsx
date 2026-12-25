import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ACKKubernetes = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/alibabaCloud/advanced/architecture/ackKubernetes';

  return (
    <>
      <PageLayout>
        <PageTitle title="ACK (Kubernetes)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ACKKubernetes;
