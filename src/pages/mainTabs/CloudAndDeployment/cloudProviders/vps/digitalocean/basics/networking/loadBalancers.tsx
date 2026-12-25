import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LoadBalancers = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/basics/networking/loadBalancers';

  return (
    <>
      <PageLayout>
        <PageTitle title="Load Balancers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LoadBalancers;
