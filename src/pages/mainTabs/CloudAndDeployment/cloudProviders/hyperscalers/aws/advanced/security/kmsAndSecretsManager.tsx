import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const KMSAndSecretsManager = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/security/kmsAndSecretsManager';

  return (
    <>
      <PageLayout>
        <PageTitle title="KMS & Secrets Manager" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default KMSAndSecretsManager;
