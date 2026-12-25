import PageLayout from '@/components/navigationUI/pageLayout';
import PageTitle from '@/components/pageComponents/pageTitle';
import Notes from '@/components/pageComponents/notes/notes';

const UsersGroupsRoles = () => {
  const markdownFilePath = 'CloudAndDeployment/cloudProviders/hyperscalers/aws/basics/iam/usersGroupsRoles';

  return (
    <>
      <PageLayout>
        <PageTitle title="Users, Groups & Roles" />
        <Notes filePath={markdownFilePath} />
      </PageLayout>
    </>
  );
};

export default UsersGroupsRoles;
