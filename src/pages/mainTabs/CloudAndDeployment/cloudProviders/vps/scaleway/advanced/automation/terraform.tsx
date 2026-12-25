import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const Terraform = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/vps/scaleway/advanced/automation/terraform';

  return (
    <>
      <PageLayout>
        <PageTitle title="Terraform on Scaleway" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default Terraform;
