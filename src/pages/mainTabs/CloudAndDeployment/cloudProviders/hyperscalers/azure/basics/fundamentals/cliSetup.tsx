import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const CLISetup = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/azure/basics/fundamentals/cliSetup';

  return (
    <>
      <PageLayout>
        <PageTitle title="Azure CLI Setup" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default CLISetup;
