import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const SecurityHubAndGuardDuty = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/advanced/security/securityHubAndGuardDuty';

  return (
    <>
      <PageLayout>
        <PageTitle title="Security Hub & GuardDuty" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default SecurityHubAndGuardDuty;
