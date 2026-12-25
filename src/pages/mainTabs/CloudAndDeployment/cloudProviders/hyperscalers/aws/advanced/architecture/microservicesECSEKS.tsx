import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const MicroservicesECSEKS = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/architecture/microservicesECSEKS';

  return (
    <>
      <PageLayout>
        <PageTitle title="Microservices & ECS/EKS" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default MicroservicesECSEKS;
