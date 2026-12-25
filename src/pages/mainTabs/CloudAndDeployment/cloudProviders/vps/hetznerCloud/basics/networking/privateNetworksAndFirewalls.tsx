import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PrivateNetworksAndFirewalls = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/hetznerCloud/basics/networking/privateNetworksAndFirewalls';

  return (
    <>
      <PageLayout>
        <PageTitle title="Private Networks & Firewalls" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PrivateNetworksAndFirewalls;
