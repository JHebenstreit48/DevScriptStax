import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DoctlCLI = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/digitalocean/advanced/automation/doctlCLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="doctl CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DoctlCLI;
