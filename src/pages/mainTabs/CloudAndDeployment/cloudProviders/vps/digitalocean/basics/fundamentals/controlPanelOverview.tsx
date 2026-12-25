import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const ControlPanelOverview = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/basics/fundamentals/controlPanelOverview';

  return (
    <>
      <PageLayout>
        <PageTitle title="Control Panel Overview" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default ControlPanelOverview;
