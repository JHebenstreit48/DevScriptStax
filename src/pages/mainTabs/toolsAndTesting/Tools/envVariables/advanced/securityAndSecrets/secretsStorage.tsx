import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SecretsStorage = () => {
  const markdownFilePath = 'toolsAndTesting/Tools/envVariables/advanced/securityAndSecrets/secretsStorage';

  return (
    <>
      <PageLayout>
        <PageTitle title="Secrets Storage" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SecretsStorage;
