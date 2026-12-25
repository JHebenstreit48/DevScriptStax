import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const VaultAndKeyManagement = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/oracleCloud/advanced/security/vaultAndKeyManagement';

  return (
    <>
      <PageLayout>
        <PageTitle title="Vault & Key Management" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default VaultAndKeyManagement;
