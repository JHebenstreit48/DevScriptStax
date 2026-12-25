import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const HcloudK8s = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/advanced/kubernetes/hcloudK8s';

  return (
    <>
      <PageLayout>
        <PageTitle title="hcloud-k8s (Self-Managed K8s)" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default HcloudK8s;
