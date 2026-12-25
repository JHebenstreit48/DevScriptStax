import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VLANsAndFirewalls = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/basics/networking/vlansAndFirewalls';

  return (
    <>
      <PageLayout>
        <PageTitle title="VLANs & Firewalls" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VLANsAndFirewalls;
