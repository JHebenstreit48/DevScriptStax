import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const NodeBalancers = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/basics/networking/nodebalancers';

  return (
    <>
      <PageLayout>
        <PageTitle title="NodeBalancers" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default NodeBalancers;
