import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const TerraformOnGCP = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/infrastructureAsCode/terraformOnGCP';

  return (
    <>
      <PageLayout>
        <PageTitle title="Terraform on GCP" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default TerraformOnGCP;
