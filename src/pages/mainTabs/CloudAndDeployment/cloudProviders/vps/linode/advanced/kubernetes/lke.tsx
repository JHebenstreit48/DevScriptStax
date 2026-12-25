import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LKE = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/advanced/kubernetes/lke';

  return (
    <>
      <PageLayout>
        <PageTitle title="LKE (Kubernetes Engine)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LKE;
