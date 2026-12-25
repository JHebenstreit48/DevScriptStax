import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const PoliciesAndPermissions = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/iam/policiesAndPermissions';

  return (
    <>
      <PageLayout>
        <PageTitle title="Policies & Permissions" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default PoliciesAndPermissions;
