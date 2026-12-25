import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const DeploymentManager = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/advanced/infrastructureAsCode/deploymentManager';

  return (
    <>
      <PageLayout>
        <PageTitle title="Deployment Manager" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default DeploymentManager;
