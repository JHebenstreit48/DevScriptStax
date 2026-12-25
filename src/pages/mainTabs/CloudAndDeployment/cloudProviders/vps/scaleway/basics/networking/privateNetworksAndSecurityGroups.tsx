import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PrivateNetworksAndSecurityGroups = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/basics/networking/privateNetworksAndSecurityGroups';

  return (
    <>
      <PageLayout>
        <PageTitle title="Private Networks & Security Groups" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PrivateNetworksAndSecurityGroups;
