import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const RolesAndMembers = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/googleCloud/basics/iam/rolesAndMembers';

  return (
    <>
      <PageLayout>
        <PageTitle title="IAM Roles & Members" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default RolesAndMembers;
