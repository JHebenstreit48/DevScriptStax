import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PerEnvironmentConfig = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/ciAndDeploy/perEnvironmentConfig';

  return (
    <>
      <PageLayout>
        <PageTitle title="Per-Environment Config" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PerEnvironmentConfig;
