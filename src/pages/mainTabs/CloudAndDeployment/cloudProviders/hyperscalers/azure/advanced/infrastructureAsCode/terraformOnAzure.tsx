import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TerraformOnAzure = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/advanced/infrastructureAsCode/terraformOnAzure';

  return (
    <>
      <PageLayout>
        <PageTitle title="Terraform on Azure" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TerraformOnAzure;
