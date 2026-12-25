import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const LinodeCLI = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/linode/advanced/automation/linodeCLI';

  return (
    <>
      <PageLayout>
        <PageTitle title="Linode CLI" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default LinodeCLI;
