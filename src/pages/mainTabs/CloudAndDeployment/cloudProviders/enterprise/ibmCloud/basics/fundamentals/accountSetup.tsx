import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const AccountSetup = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/enterprise/ibmCloud/basics/fundamentals/accountSetup';

  return (
    <>
      <PageLayout>
        <PageTitle title="Account Setup & Lite Tier" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default AccountSetup;
